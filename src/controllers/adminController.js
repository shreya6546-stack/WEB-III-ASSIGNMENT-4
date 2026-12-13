import { getDb } from '../config/db.js';


function getAllUsers(req, res) {
  const db = getDb();
  const users = db
    .prepare('SELECT id, username, email, role, createdAt, updatedAt FROM users ORDER BY createdAt DESC')
    .all();

  return res.status(200).json(users);
}


function getAllNotes(req, res) {
  const db = getDb();
  const notes = db
    .prepare('SELECT _id, title, content, owner, createdAt, updatedAt FROM notes ORDER BY createdAt DESC')
    .all();

  return res.status(200).json(notes);
}


function getAuditLogs(req, res) {
  const db = getDb();
  const logs = db
    .prepare('SELECT id, event, actorId, details, createdAt FROM audit_logs ORDER BY createdAt DESC LIMIT 100')
    .all();

  return res.status(200).json(logs);
}

export { getAllUsers, getAllNotes, getAuditLogs };
