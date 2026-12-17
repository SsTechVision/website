import mysql from 'mysql2/promise';

let pool = null;

function getBaseConfig() {
  const rawHost = process.env.DB_HOST || '127.0.0.1';
  const config = {
    // Avoid Windows Node IPv6 (::1) vs IPv4 (127.0.0.1) localhost mismatch
    host: rawHost === 'localhost' ? '127.0.0.1' : rawHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    // Required for MySQL 8 caching_sha2_password on localhost without TLS
    allowPublicKeyRetrieval: true,
  };

  if (process.env.DB_SSL === 'true') {
    config.ssl = { rejectUnauthorized: false };
  }

  return config;
}

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      ...getBaseConfig(),
      database: process.env.DB_NAME || 'sstechvision',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return pool;
}

export async function initDatabase() {
  const dbName = process.env.DB_NAME || 'sstechvision';

  // Local MySQL allows CREATE DATABASE; some managed cloud DBs pre-create it
  try {
    const bootstrap = await mysql.createConnection(getBaseConfig());
    try {
      await bootstrap.query(
        `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, '')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
    } finally {
      await bootstrap.end();
    }
  } catch (err) {
    console.warn('Skipping CREATE DATABASE (using existing DB):', err.message);
  }

  const db = getPool();
  await db.query(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL,
      phone VARCHAR(40) NOT NULL,
      service VARCHAR(140) NOT NULL,
      budget VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS audits (
      id INT AUTO_INCREMENT PRIMARY KEY,
      business_name VARCHAR(160) NOT NULL,
      website_url VARCHAR(255) DEFAULT NULL,
      phone VARCHAR(40) NOT NULL,
      focus_areas VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
