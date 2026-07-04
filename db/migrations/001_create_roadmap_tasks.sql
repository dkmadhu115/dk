-- Roadmap v1 task tracker.
-- A single self-referencing table models the full tree:
--   feature (parent_id IS NULL) -> task -> subtask (arbitrary depth).
-- Status changes auto-stamp started_at / completed_at / updated_at via trigger.

CREATE TABLE IF NOT EXISTS roadmap_tasks (
  id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code         TEXT UNIQUE NOT NULL,                 -- human ref, e.g. W1-01, W1-01.2
  parent_id    BIGINT REFERENCES roadmap_tasks(id) ON DELETE CASCADE,
  version      TEXT NOT NULL DEFAULT 'v1',
  wave         SMALLINT,                             -- 1, 2, 3
  title        TEXT NOT NULL,
  description  TEXT,
  impact       SMALLINT CHECK (impact BETWEEN 1 AND 5),
  effort       SMALLINT CHECK (effort BETWEEN 1 AND 5),
  status       TEXT NOT NULL DEFAULT 'todo'
                 CHECK (status IN ('todo','in_progress','done','blocked','cancelled')),
  sort_order   INTEGER NOT NULL DEFAULT 0,
  started_at   TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_roadmap_tasks_parent ON roadmap_tasks(parent_id);
CREATE INDEX IF NOT EXISTS idx_roadmap_tasks_status ON roadmap_tasks(status);
CREATE INDEX IF NOT EXISTS idx_roadmap_tasks_wave   ON roadmap_tasks(wave);

CREATE OR REPLACE FUNCTION roadmap_tasks_touch() RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  IF NEW.status = 'in_progress'
     AND OLD.status IS DISTINCT FROM 'in_progress'
     AND NEW.started_at IS NULL THEN
    NEW.started_at := now();
  END IF;
  IF NEW.status = 'done' AND OLD.status IS DISTINCT FROM 'done' THEN
    NEW.completed_at := now();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_roadmap_tasks_touch ON roadmap_tasks;
CREATE TRIGGER trg_roadmap_tasks_touch
  BEFORE UPDATE ON roadmap_tasks
  FOR EACH ROW EXECUTE FUNCTION roadmap_tasks_touch();
