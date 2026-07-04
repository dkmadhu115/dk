#!/usr/bin/env bash
# Roadmap task tracker CLI — updates the Neon roadmap_tasks table.
#
# Usage:
#   db/task.sh tree                 # show the full task tree with status
#   db/task.sh todo                 # list open (todo/in_progress) tasks
#   db/task.sh start <code>         # mark a task in_progress
#   db/task.sh done  <code>         # mark a task done
#   db/task.sh block <code>         # mark a task blocked
#   db/task.sh reset <code>         # back to todo (clears timestamps)
#   db/task.sh progress             # per-wave completion summary
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
URL="$(grep '^DATABASE_URL_UNPOOLED=' "$ROOT/.env.local" | cut -d= -f2-)"
[ -z "${URL:-}" ] && { echo "DATABASE_URL_UNPOOLED not found in .env.local" >&2; exit 1; }

cmd="${1:-tree}"
code="${2:-}"

TREE_SQL="WITH RECURSIVE t AS (
  SELECT id, parent_id, code, title, status, wave, impact, effort, sort_order,
         0 AS depth, ARRAY[sort_order] AS path
  FROM roadmap_tasks WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.parent_id, c.code, c.title, c.status, c.wave, c.impact, c.effort,
         c.sort_order, t.depth + 1, t.path || c.sort_order
  FROM roadmap_tasks c JOIN t ON c.parent_id = t.id
)
SELECT repeat('    ', depth) || code || '  ' || title AS task,
       status,
       CASE WHEN impact IS NOT NULL THEN 'I' || impact || '/E' || effort ELSE '' END AS score
FROM t ORDER BY path;"

need_code() { [ -n "$code" ] || { echo "usage: db/task.sh $cmd <code>" >&2; exit 1; }; }

case "$cmd" in
  tree)  psql "$URL" -c "$TREE_SQL" ;;
  todo)  psql "$URL" -c "SELECT code, title, status FROM roadmap_tasks WHERE status IN ('todo','in_progress') ORDER BY sort_order;" ;;
  start) need_code; psql "$URL" -c "UPDATE roadmap_tasks SET status='in_progress' WHERE code='$code' RETURNING code, title, status, started_at;" ;;
  done)  need_code; psql "$URL" -c "UPDATE roadmap_tasks SET status='done' WHERE code='$code' RETURNING code, title, status, completed_at;" ;;
  block) need_code; psql "$URL" -c "UPDATE roadmap_tasks SET status='blocked' WHERE code='$code' RETURNING code, title, status;" ;;
  reset) need_code; psql "$URL" -c "UPDATE roadmap_tasks SET status='todo', started_at=NULL, completed_at=NULL WHERE code='$code' RETURNING code, title, status;" ;;
  progress)
    psql "$URL" -c "SELECT wave,
             count(*) FILTER (WHERE status='done')        AS done,
             count(*) FILTER (WHERE status='in_progress') AS doing,
             count(*) FILTER (WHERE status='todo')        AS todo,
             count(*)                                     AS total
      FROM roadmap_tasks GROUP BY wave ORDER BY wave;" ;;
  *) echo "usage: db/task.sh [tree|todo|start <code>|done <code>|block <code>|reset <code>|progress]" >&2; exit 1 ;;
esac
