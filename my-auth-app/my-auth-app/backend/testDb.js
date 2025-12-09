import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

async function testDatabase() {
  try {
    console.log('🔍 Testing database connection...')
    
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'auth_db'
    })
    
    console.log('✅ Database connection successful!')
    
    // Test 1: Check tables
    console.log('\n📋 Checking tables...')
    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ?"
      , [process.env.DB_NAME || 'auth_db']
    )
    console.log('Tables found:', tables.map(t => t.TABLE_NAME))
    
    // Test 2: Check users table structure
    console.log('\n📊 Users table structure:')
    const [userColumns] = await connection.query('DESCRIBE users')
    console.table(userColumns)
    
    // Test 3: Count records
    console.log('\n📈 Record counts:')
    const [users] = await connection.query('SELECT COUNT(*) as count FROM users')
    console.log(`Users: ${users[0].count}`)
    
    const [votes] = await connection.query('SELECT COUNT(*) as count FROM votes')
    console.log(`Votes: ${votes[0].count}`)
    
    const [participants] = await connection.query('SELECT COUNT(*) as count FROM participants')
    console.log(`Participants: ${participants[0].count}`)
    
    await connection.end()
    console.log('\n✅ All tests passed!')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

testDatabase()
