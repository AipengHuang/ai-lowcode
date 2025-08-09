const Database = require('better-sqlite3');
const path = require('node:path');

// 创建数据库文件
const dbPath = path.join(__dirname, '..', 'dev.db');
const db = new Database(dbPath);

// 创建表
const createTables = `
CREATE TABLE IF NOT EXISTS User (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  password TEXT
);

CREATE TABLE IF NOT EXISTS Chat (
  id TEXT PRIMARY KEY,
  createdAt INTEGER NOT NULL,
  title TEXT NOT NULL,
  userId TEXT NOT NULL REFERENCES User(id),
  visibility TEXT DEFAULT 'private'
);

CREATE TABLE IF NOT EXISTS Message_v2 (
  id TEXT PRIMARY KEY,
  chatId TEXT NOT NULL REFERENCES Chat(id),
  role TEXT NOT NULL,
  parts TEXT NOT NULL,
  attachments TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS Vote_v2 (
  chatId TEXT NOT NULL REFERENCES Chat(id),
  messageId TEXT NOT NULL REFERENCES Message_v2(id),
  isUpvoted INTEGER NOT NULL,
  PRIMARY KEY (chatId, messageId)
);

CREATE TABLE IF NOT EXISTS Document (
  id TEXT NOT NULL,
  createdAt INTEGER NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  kind TEXT DEFAULT 'text',
  userId TEXT NOT NULL REFERENCES User(id),
  PRIMARY KEY (id, createdAt)
);

CREATE TABLE IF NOT EXISTS Suggestion (
  id TEXT PRIMARY KEY,
  documentId TEXT NOT NULL,
  documentCreatedAt INTEGER NOT NULL,
  originalText TEXT NOT NULL,
  suggestedText TEXT NOT NULL,
  description TEXT,
  isResolved INTEGER DEFAULT 0,
  userId TEXT NOT NULL REFERENCES User(id),
  createdAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS Stream (
  id TEXT PRIMARY KEY,
  chatId TEXT NOT NULL REFERENCES Chat(id),
  createdAt INTEGER NOT NULL
);
`;

try {
  db.exec(createTables);
  console.log('✅ 数据库表创建成功!');
} catch (error) {
  console.error('❌ 数据库表创建失败:', error);
} finally {
  db.close();
}
