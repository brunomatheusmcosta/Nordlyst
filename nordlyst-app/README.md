# Nordlyst

Metas, tarefas, hábitos e finanças com gamificação leve. Aplicativo web instalável (PWA) com servidor Node.js e banco PostgreSQL.

## Como é composto

| Parte | Tecnologia |
|---|---|
| Banco | PostgreSQL 14+ (`schema.sql`, aplicado automaticamente ao iniciar) |
| API | Node.js 20+, Express, JWT (30 dias), senhas com bcrypt |
| App | HTML/CSS/JS em `public/`, instalável como PWA |
| Mobile nativo (opcional) | Capacitor (Android e iOS) |

Tabelas: `users`, `scores` (pontuação), `activity`, `goals`, `goal_items`, `tasks`, `habits`, `habit_checks`, `transactions`, `password_resets`.

## Rodar localmente (Docker)

```bash
cp .env.example .env      # edite JWT_SECRET (32+ caracteres) e DB_PASSWORD
docker compose up --build
```

Abra http://localhost:3000. Sem SMTP configurado, o link de recuperação de senha aparece nos logs do servidor (`docker compose logs api`).

## Rodar sem Docker

Requer Node 20.6+ e um PostgreSQL vazio.

```bash
cp .env.example .env      # defina DATABASE_URL e JWT_SECRET
npm install
npm run dev
```

## Publicar na internet

Qualquer hospedagem com Node e PostgreSQL gerenciado serve (Render, Railway, Fly.io, VPS).

1. Crie o banco e copie a URL de conexão para `DATABASE_URL` (use `PGSSL=1` se o provedor exigir SSL).
2. Defina `JWT_SECRET`, `APP_URL` (ex.: `https://nordlyst.seudominio.com`) e, para e-mails reais, `SMTP_URL`.
3. Suba o container do `Dockerfile` (ou rode `npm start`). Exija **HTTPS**: PWA, service worker e login com Google só funcionam assim.

Verificação de saúde: `GET /healthz`.

## Instalar no celular (sem loja)

- **Android (Chrome):** menu ⋮ → Instalar aplicativo.
- **iPhone/iPad (Safari):** Compartilhar → Adicionar à Tela de Início.
- **Windows, Mac e Linux (Chrome/Edge):** ícone de instalar na barra de endereço.

## Publicar nas lojas (Google Play e App Store)

Usa o Capacitor para empacotar o app. Edite `server.url` em `capacitor.config.json` para o seu domínio HTTPS.

```bash
npm i -D @capacitor/cli
npm i @capacitor/core @capacitor/android @capacitor/ios
npx cap add android      # build com Android Studio
npx cap add ios          # build com Xcode (exige um Mac)
npx cap sync
```

A publicação exige contas de desenvolvedor (Google Play e Apple Developer). A Apple pode recusar apps que sejam apenas um site embutido; se isso ocorrer, será preciso acrescentar recursos nativos (por exemplo, notificações push).

## Login com Google (opcional)

Crie um ID de cliente OAuth do tipo "Aplicativo da Web" no Google Cloud, autorize a origem do seu domínio e defina `GOOGLE_CLIENT_ID`. O botão aparece sozinho quando a variável existe.

## API

Todas as rotas usam JSON; as autenticadas exigem `Authorization: Bearer <token>`.

| Método e rota | Função |
|---|---|
| `POST /api/auth/register`, `/login`, `/google` | Cadastro e entrada; devolvem `token`, `user` e `state` |
| `POST /api/auth/forgot`, `/reset` | Recuperação de senha por e-mail (link válido por 1 hora) |
| `GET /api/state` | Metas, tarefas, hábitos, finanças e pontuação do usuário |
| `PUT /api/state` | Salva o estado completo, em uma transação |
| `PATCH /api/me`, `DELETE /api/me` | Editar perfil e excluir a conta com todos os dados |

## Limitações conhecidas

- **Sincronização:** o app salva o estado inteiro de uma vez e vale a última gravação. Se a mesma conta for editada em dois aparelhos ao mesmo tempo, a última alteração prevalece.
- **Offline:** o app abre sem internet, mas só mostra os dados depois de se conectar ao servidor. Alterações feitas sem conexão são reenviadas quando ela volta, desde que a página continue aberta.
- **Pontuação:** o XP é calculado no aplicativo; o servidor guarda o valor, mas não o valida.
- **Testes:** este projeto não tem testes automatizados e não foi executado contra um PostgreSQL real durante a criação. Rode o passo a passo acima e verifique cada tela antes de publicar.
- **Segurança:** não há verificação de e-mail no cadastro, e uma senha redefinida não encerra sessões já abertas.
