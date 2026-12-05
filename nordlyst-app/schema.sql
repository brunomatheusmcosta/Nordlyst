-- Nordlyst: esquema PostgreSQL (idempotente, executado na inicialização do servidor)

CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  email         text NOT NULL,
  password_hash text NOT NULL,
  cfg           jsonb NOT NULL DEFAULT '{"notif":false,"reset":true}',
  last_reset    date,
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON users (lower(email));

-- Pontuação (XP acumulado) e atividade diária de tarefas
CREATE TABLE IF NOT EXISTS scores (
  user_id    uuid PRIMARY KEY REFERENCES users ON DELETE CASCADE,
  xp         integer NOT NULL DEFAULT 0 CHECK (xp >= 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS activity (
  user_id    uuid REFERENCES users ON DELETE CASCADE,
  day        date,
  tasks_done integer NOT NULL CHECK (tasks_done >= 0),
  PRIMARY KEY (user_id, day)
);

-- Metas e seus itens de checklist
CREATE TABLE IF NOT EXISTS goals (
  user_id     uuid REFERENCES users ON DELETE CASCADE,
  id          text,
  name        text NOT NULL,
  description text NOT NULL DEFAULT '',
  start_date  date NOT NULL,
  end_date    date NOT NULL,
  category    text NOT NULL,
  type        text NOT NULL CHECK (type IN ('q','c')),
  target      numeric NOT NULL DEFAULT 0,
  current     numeric NOT NULL DEFAULT 0,
  unit        text NOT NULL DEFAULT '',
  done        boolean NOT NULL DEFAULT false,
  done_at     date,
  archived    boolean NOT NULL DEFAULT false,
  PRIMARY KEY (user_id, id)
);
CREATE TABLE IF NOT EXISTS goal_items (
  user_id uuid,
  goal_id text,
  pos     integer,
  text    text NOT NULL,
  done    boolean NOT NULL DEFAULT false,
  PRIMARY KEY (user_id, goal_id, pos),
  FOREIGN KEY (user_id, goal_id) REFERENCES goals (user_id, id) ON DELETE CASCADE
);

-- Tarefas diárias
CREATE TABLE IF NOT EXISTS tasks (
  user_id  uuid REFERENCES users ON DELETE CASCADE,
  id       text,
  text     text NOT NULL,
  priority smallint NOT NULL DEFAULT 1 CHECK (priority BETWEEN 0 AND 2),
  done     boolean NOT NULL DEFAULT false,
  done_at  date,
  awarded  boolean NOT NULL DEFAULT false,
  pos      integer NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, id)
);

-- Hábitos e dias cumpridos
CREATE TABLE IF NOT EXISTS habits (
  user_id   uuid REFERENCES users ON DELETE CASCADE,
  id        text,
  name      text NOT NULL,
  frequency text NOT NULL DEFAULT 'Diário',
  target    integer NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, id)
);
CREATE TABLE IF NOT EXISTS habit_checks (
  user_id  uuid,
  habit_id text,
  day      date,
  PRIMARY KEY (user_id, habit_id, day),
  FOREIGN KEY (user_id, habit_id) REFERENCES habits (user_id, id) ON DELETE CASCADE
);

-- Financeiro: kind 'r' = receita, 'd' = despesa
CREATE TABLE IF NOT EXISTS transactions (
  user_id     uuid REFERENCES users ON DELETE CASCADE,
  id          text,
  kind        char(1) NOT NULL CHECK (kind IN ('r','d')),
  amount      numeric(12,2) NOT NULL CHECK (amount > 0),
  category    text NOT NULL,
  description text NOT NULL DEFAULT '',
  date        date NOT NULL,
  PRIMARY KEY (user_id, id)
);
CREATE INDEX IF NOT EXISTS transactions_user_date ON transactions (user_id, date);

-- Recuperação de senha (guarda apenas o hash do token)
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash text PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
