import 'server-only';

import {
  eq,
} from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import path from 'node:path';

import {
  user,
  type User,
} from './schema';
import { generateUUID } from '../utils';
import { generateHashedPassword } from './utils';
import { ChatSDKError } from '../errors';

// 简化的数据库初始化
let db: ReturnType<typeof drizzle>;

function initDatabase() {
  if (db) return db;

  try {
    const dbPath = path.resolve(process.cwd(), 'dev.db');
    console.log('Database path:', dbPath);

    const sqlite = new Database(dbPath);

    // 创建表
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS User (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        password TEXT
      );
    `);

    db = drizzle(sqlite);
    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

// 初始化数据库
const database = initDatabase();

export async function getUser(email: string): Promise<Array<User>> {
  try {
    return await database.select().from(user).where(eq(user.email, email));
  } catch (error) {
    console.error('Failed to get user:', error);
    throw new ChatSDKError(
      'bad_request:database',
      'Failed to get user by email',
    );
  }
}

export async function createUser(email: string, password: string) {
  const hashedPassword = generateHashedPassword(password);

  try {
    return await database.insert(user).values({
      id: generateUUID(),
      email,
      password: hashedPassword,
    });
  } catch (error) {
    console.error('Failed to create user:', error);
    throw new ChatSDKError('bad_request:database', 'Failed to create user');
  }
}

export async function createGuestUser() {
  const id = generateUUID();
  const email = `guest-${Date.now()}`;
  const password = generateHashedPassword(generateUUID());

  try {
    return await database
      .insert(user)
      .values({ id, email, password })
      .returning({
        id: user.id,
        email: user.email,
      });
  } catch (error) {
    console.error('Failed to create guest user:', error);
    throw new ChatSDKError(
      'bad_request:database',
      'Failed to create guest user',
    );
  }
}

// 导出所有其他函数为简化版本，暂时返回空数组或默认值
export async function saveChat() {
  return { id: generateUUID() };
}

export async function deleteChatById() {
  return;
}

export async function getChatById() {
  return null;
}

export async function getMessageCountByUserId() {
  return 0;
}

export async function getMessagesByChatId() {
  return [];
}

export async function saveMessages() {
  return;
}

export async function createStreamId() {
  return;
}
