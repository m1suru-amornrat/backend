import mysql from 'mysql2/promise';
import dotenv from 'dotenv';


dotenv.config();
 const pool = mysql.createPool({
    host: process.env.DB_HOTS || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'bookstore_db',
    waitForConnections: true,
    connectionLimit: 18,
    queueLimit: 0
});

//Test connection
try {
    const connection = await pool.getConnection();
     console.log('Successfully connected to MySQL database: ' + (process.env.DB_NAME || 'bookstore_db'));
  connection.release();
} catch (error) {
  console.error('Database connection failed! Error details:', error.message);
}

export default pool;