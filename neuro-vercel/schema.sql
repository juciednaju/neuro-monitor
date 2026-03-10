CREATE TABLE IF NOT EXISTS alunos (
  id        SERIAL PRIMARY KEY,
  nome      TEXT NOT NULL,
  matricula TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  turma     TEXT,
  curso     TEXT,
  criado_em TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fichas (
  id               SERIAL PRIMARY KEY,
  aluno_id         INTEGER NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
  semana_inicio    TEXT NOT NULL,
  semana_fim       TEXT NOT NULL,
  assunto          TEXT,
  objetivo         TEXT,
  recompensa       TEXT,
  recompensa_outro TEXT,
  ambiente         BOOLEAN DEFAULT FALSE,
  ritual           BOOLEAN DEFAULT FALSE,
  janela1          BOOLEAN DEFAULT FALSE,
  janela2          BOOLEAN DEFAULT FALSE,
  janela3          BOOLEAN DEFAULT FALSE,
  recuperacao      BOOLEAN DEFAULT FALSE,
  ideias           TEXT,
  gentileza        BOOLEAN DEFAULT FALSE,
  gentileza_frase  TEXT,
  obs              TEXT,
  pts_planej       INTEGER DEFAULT 0,
  pts_discip       INTEGER DEFAULT 0,
  pts_esforco      INTEGER DEFAULT 0,
  pts_consol       INTEGER DEFAULT 0,
  pts_mindset      INTEGER DEFAULT 0,
  total            INTEGER DEFAULT 0,
  criado_em        TIMESTAMP DEFAULT NOW(),
  UNIQUE(aluno_id, semana_inicio)
);

-- Aluno demo para testar (senha: 1234)
INSERT INTO alunos (nome, matricula, senha_hash, turma, curso)
VALUES ('Aluno Demo', '2024001', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'INFO 3A', 'Informática')
ON CONFLICT (matricula) DO NOTHING;
