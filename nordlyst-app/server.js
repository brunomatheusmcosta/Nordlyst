'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const express = require('express'), helmet = require('helmet'), cors = require('cors');
const rateLimit = require('express-rate-limit'), bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken');
const { Pool, types } = require('pg');

types.setTypeParser(1082, v => v);        // DATE como 'AAAA-MM-DD' (sem fuso)
types.setTypeParser(1700, parseFloat);    // NUMERIC como número
types.setTypeParser(20, parseInt);        // BIGINT como número

const { DATABASE_URL, JWT_SECRET, PORT = 3000, APP_URL = 'http://localhost:3000', GOOGLE_CLIENT_ID,
  CORS_ORIGINS = '', SMTP_URL, MAIL_FROM = 'Nordlyst <no-reply@nordlyst.app>', PGSSL } = process.env;
if (!DATABASE_URL) { console.error('Defina DATABASE_URL.'); process.exit(1); }
if (!JWT_SECRET || JWT_SECRET.length < 32) { console.error('Defina JWT_SECRET com 32+ caracteres.'); process.exit(1); }

const db = new Pool({ connectionString: DATABASE_URL, ssl: PGSSL === '1' ? { rejectUnauthorized: false } : undefined });
const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: { directives: {
  defaultSrc: ["'self'"], scriptSrc: ["'self'", 'https://accounts.google.com'],
  styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://accounts.google.com'],
  fontSrc: ['https://fonts.gstatic.com'], connectSrc: ["'self'", 'https://accounts.google.com'],
  frameSrc: ['https://accounts.google.com'], imgSrc: ["'self'", 'data:'], workerSrc: ["'self'"],
  manifestSrc: ["'self'"], upgradeInsecureRequests: null } } }));
const origins = CORS_ORIGINS.split(',').map(s => s.trim()).filter(Boolean);
app.use('/api', cors({ origin: origins.length ? origins : false }));
app.use(express.json({ limit: '2mb' }));

const lim = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Muitas tentativas. Aguarde alguns minutos.' } });
const sign = id => jwt.sign({ sub: id }, JWT_SECRET, { expiresIn: '30d' });
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const em = x => String(x || '').trim().toLowerCase();
const okE = x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x) && x.length < 255;
const A = fn => (q, s) => fn(q, s).catch(e => { console.error(e); s.status(500).json({ error: 'Erro interno.' }); });
const auth = (q, s, n) => {
  try { q.uid = jwt.verify((q.headers.authorization || '').slice(7), JWT_SECRET).sub; n(); }
  catch { s.status(401).json({ error: 'Não autorizado.' }); }
};
const mail = async (to, subject, text) => {
  try {
    if (!SMTP_URL) return console.log(`[e-mail simulado] para ${to}\n${subject}\n${text}`);
    await require('nodemailer').createTransport(SMTP_URL).sendMail({ from: MAIL_FROM, to, subject, text });
  } catch (e) { console.error('Falha ao enviar e-mail:', e.message); }
};

// ---------- Estado do usuário (formato usado pelo app) ----------
async function getState(id) {
  const g = t => db.query(`SELECT * FROM ${t} WHERE user_id=$1`, [id]).then(r => r.rows);
  const [{ rows: [u] }, { rows: [sc] }, goals, items, tasks, habits, checks, fin, act] = await Promise.all([
    db.query('SELECT name,email,cfg,last_reset FROM users WHERE id=$1', [id]),
    db.query('SELECT xp FROM scores WHERE user_id=$1', [id]),
    g('goals'), g('goal_items'), g('tasks'), g('habits'), g('habit_checks'), g('transactions'), g('activity')]);
  return { user: { name: u.name, email: u.email }, state: {
    goals: goals.map(x => ({ id: x.id, name: x.name, desc: x.description, start: x.start_date, end: x.end_date,
      cat: x.category, type: x.type, tgt: x.target, cur: x.current, unit: x.unit, done: x.done, da: x.done_at, arch: x.archived,
      items: items.filter(i => i.goal_id === x.id).sort((a, b) => a.pos - b.pos).map(i => ({ t: i.text, d: i.done ? 1 : 0 })) })),
    tasks: tasks.sort((a, b) => a.pos - b.pos).map(x => ({ id: x.id, t: x.text, p: x.priority, done: x.done, da: x.done_at, aw: x.awarded ? 1 : 0 })),
    habits: habits.map(h => ({ id: h.id, name: h.name, freq: h.frequency, tgt: h.target,
      days: checks.filter(c => c.habit_id === h.id).map(c => c.day).sort() })),
    fin: fin.map(f => ({ id: f.id, type: f.kind, amt: f.amount, cat: f.category, desc: f.description, date: f.date })),
    xp: sc ? sc.xp : 0, th: Object.fromEntries(act.map(a => [a.day, a.tasks_done])),
    cfg: u.cfg, lr: u.last_reset || new Date().toISOString().slice(0, 10) } };
}

const ins = (c, t, cols, rows, id) => rows.length ? c.query(
  `INSERT INTO ${t} (user_id,${Object.keys(cols).map(k => `"${k}"`)}) SELECT $1,${Object.keys(cols).map(k => `"${k}"`)}
   FROM jsonb_to_recordset($2::jsonb) AS x(${Object.entries(cols).map(([k, v]) => `"${k}" ${v}`)})`,
  [id, JSON.stringify(rows)]) : null;

const S = (v, n) => String(v ?? '').slice(0, n);
app.put('/api/state', auth, A(async (q, s) => {
  const b = q.body || {}, arr = x => Array.isArray(x) ? x.slice(0, 5000) : [], id = q.uid;
  const goals = arr(b.goals), tasks = arr(b.tasks), habits = arr(b.habits), fin = arr(b.fin);
  const c = await db.connect();
  try {
    await c.query('BEGIN');
    for (const t of ['goals', 'tasks', 'habits', 'transactions', 'activity']) await c.query(`DELETE FROM ${t} WHERE user_id=$1`, [id]);
    await ins(c, 'goals', { id: 'text', name: 'text', description: 'text', start_date: 'date', end_date: 'date', category: 'text', type: 'text',
      target: 'numeric', current: 'numeric', unit: 'text', done: 'boolean', done_at: 'date', archived: 'boolean' },
      goals.map(g => ({ id: S(g.id, 40), name: S(g.name, 200), description: S(g.desc, 1000), start_date: g.start, end_date: g.end,
        category: S(g.cat, 60), type: g.type === 'c' ? 'c' : 'q', target: +g.tgt || 0, current: +g.cur || 0, unit: S(g.unit, 30),
        done: !!g.done, done_at: g.da || null, archived: !!g.arch })), id);
    await ins(c, 'goal_items', { goal_id: 'text', pos: 'int', text: 'text', done: 'boolean' },
      goals.flatMap(g => arr(g.items).map((i, p) => ({ goal_id: S(g.id, 40), pos: p, text: S(i.t, 300), done: !!i.d }))), id);
    await ins(c, 'tasks', { id: 'text', text: 'text', priority: 'smallint', done: 'boolean', done_at: 'date', awarded: 'boolean', pos: 'int' },
      tasks.map((t, p) => ({ id: S(t.id, 40), text: S(t.t, 300), priority: +t.p || 0, done: !!t.done, done_at: t.da || null, awarded: !!t.aw, pos: p })), id);
    await ins(c, 'habits', { id: 'text', name: 'text', frequency: 'text', target: 'int' },
      habits.map(h => ({ id: S(h.id, 40), name: S(h.name, 120), frequency: S(h.freq, 30), target: Math.max(1, +h.tgt || 1) })), id);
    await ins(c, 'habit_checks', { habit_id: 'text', day: 'date' },
      habits.flatMap(h => [...new Set(arr(h.days))].map(day => ({ habit_id: S(h.id, 40), day }))), id);
    await ins(c, 'transactions', { id: 'text', kind: 'text', amount: 'numeric', category: 'text', description: 'text', date: 'date' },
      fin.map(f => ({ id: S(f.id, 40), kind: f.type, amount: +f.amt, category: S(f.cat, 60), description: S(f.desc, 300), date: f.date })), id);
    await ins(c, 'activity', { day: 'date', tasks_done: 'int' },
      Object.entries(b.th || {}).slice(0, 3700).map(([day, n]) => ({ day, tasks_done: Math.max(0, +n || 0) })), id);
    await c.query(`INSERT INTO scores (user_id,xp) VALUES ($1,$2) ON CONFLICT (user_id) DO UPDATE SET xp=$2, updated_at=now()`,
      [id, Math.max(0, Math.min(2e9, Math.floor(+b.xp || 0)))]);
    await c.query('UPDATE users SET cfg=$2, last_reset=$3 WHERE id=$1',
      [id, { notif: !!(b.cfg && b.cfg.notif), reset: !(b.cfg && b.cfg.reset === false) }, /^\d{4}-\d{2}-\d{2}$/.test(b.lr) ? b.lr : null]);
    await c.query('COMMIT');
    s.json({ ok: true });
  } catch (e) {
    await c.query('ROLLBACK').catch(() => {});
    if (/^2[23]/.test(e.code)) return s.status(400).json({ error: 'Dados inválidos.' });
    throw e;
  } finally { c.release(); }
}));
app.get('/api/state', auth, A(async (q, s) => {
  try { s.json(await getState(q.uid)); } catch (e) { if (e instanceof TypeError) return s.status(401).json({ error: 'Não autorizado.' }); throw e; }
}));

// ---------- Autenticação ----------
const newUser = async (name, email, pass) => {
  const { rows: [u] } = await db.query('INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id', [name, email, await bcrypt.hash(pass, 12)]);
  await db.query('INSERT INTO scores (user_id) VALUES ($1)', [u.id]);
  return u;
};
const session = async (id, s, code = 200) => s.status(code).json({ token: sign(id), ...(await getState(id)) });

app.get('/api/config', (q, s) => s.json({ google: GOOGLE_CLIENT_ID || null }));

app.post('/api/auth/register', lim, A(async (q, s) => {
  const name = S(q.body.name, 100).trim(), email = em(q.body.email), pass = String(q.body.password || '');
  if (!name || !okE(email) || pass.length < 8 || pass.length > 200) return s.status(400).json({ error: 'Informe nome, e-mail válido e senha com 8+ caracteres.' });
  try { await session((await newUser(name, email, pass)).id, s, 201); }
  catch (e) { if (e.code === '23505') return s.status(409).json({ error: 'Este e-mail já está cadastrado.' }); throw e; }
}));

app.post('/api/auth/login', lim, A(async (q, s) => {
  const { rows: [u] } = await db.query('SELECT id,password_hash FROM users WHERE email=$1', [em(q.body.email)]);
  const ok = await bcrypt.compare(String(q.body.password || ''), u ? u.password_hash : '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvali');
  if (!u || !ok) return s.status(401).json({ error: 'E-mail ou senha incorretos.' });
  await session(u.id, s);
}));

app.post('/api/auth/google', lim, A(async (q, s) => {
  if (!GOOGLE_CLIENT_ID) return s.status(404).json({ error: 'Login com Google não configurado.' });
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(String(q.body.credential || '')));
  const t = await r.json().catch(() => ({}));
  if (!r.ok || t.aud !== GOOGLE_CLIENT_ID || String(t.email_verified) !== 'true') return s.status(401).json({ error: 'Token do Google inválido.' });
  const email = em(t.email);
  let { rows: [u] } = await db.query('SELECT id FROM users WHERE email=$1', [email]);
  if (!u) u = await newUser(S(t.name || email.split('@')[0], 100), email, crypto.randomBytes(24).toString('hex'));
  await session(u.id, s);
}));

app.post('/api/auth/forgot', lim, A(async (q, s) => {
  const email = em(q.body.email);
  const { rows: [u] } = await db.query('SELECT id FROM users WHERE email=$1', [email]);
  if (u) {
    const tk = crypto.randomBytes(32).toString('hex');
    await db.query(`INSERT INTO password_resets (token_hash,user_id,expires_at) VALUES ($1,$2,now() + interval '1 hour')`, [sha(tk), u.id]);
    await mail(email, 'Redefinir sua senha do Nordlyst', `Para criar uma nova senha (válido por 1 hora), acesse:\n${APP_URL}/?reset=${tk}\n\nSe não foi você, ignore este e-mail.`);
  }
  s.json({ ok: true });
}));

app.post('/api/auth/reset', lim, A(async (q, s) => {
  const pass = String(q.body.password || '');
  if (pass.length < 8 || pass.length > 200) return s.status(400).json({ error: 'A senha precisa ter 8+ caracteres.' });
  const { rows: [r] } = await db.query('DELETE FROM password_resets WHERE token_hash=$1 AND expires_at>now() RETURNING user_id', [sha(String(q.body.token || ''))]);
  if (!r) return s.status(400).json({ error: 'Link inválido ou expirado.' });
  await db.query('UPDATE users SET password_hash=$2 WHERE id=$1', [r.user_id, await bcrypt.hash(pass, 12)]);
  s.json({ ok: true });
}));

// ---------- Perfil ----------
app.patch('/api/me', auth, A(async (q, s) => {
  const name = S(q.body.name, 100).trim(), email = em(q.body.email);
  if (!name || !okE(email)) return s.status(400).json({ error: 'Nome ou e-mail inválido.' });
  try { await db.query('UPDATE users SET name=$2,email=$3 WHERE id=$1', [q.uid, name, email]); s.json({ user: { name, email } }); }
  catch (e) { if (e.code === '23505') return s.status(409).json({ error: 'Este e-mail já está em uso.' }); throw e; }
}));
app.delete('/api/me', auth, A(async (q, s) => { await db.query('DELETE FROM users WHERE id=$1', [q.uid]); s.json({ ok: true }); }));

// ---------- Estáticos e saúde ----------
app.get('/healthz', A(async (q, s) => { await db.query('SELECT 1'); s.json({ ok: true }); }));
app.use('/api', (q, s) => s.status(404).json({ error: 'Rota não encontrada.' }));
app.use(express.static(path.join(__dirname, 'public'), { setHeaders: (r, f) => { if (f.endsWith('sw.js')) r.setHeader('Cache-Control', 'no-cache'); } }));

(async () => {
  for (let i = 0; ; i++) {
    try { await db.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')); break; }
    catch (e) { if (i > 15) { console.error('Banco indisponível:', e.message); process.exit(1); } await new Promise(r => setTimeout(r, 2000)); }
  }
  app.listen(PORT, () => console.log(`Nordlyst em ${APP_URL} (porta ${PORT})`));
})();
