import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

async function checkDatabase() {
  try {
    console.log('🔍 Checking database...\n')
    
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'auth_db'
    })
    
    // Check users table
    console.log('📋 === USERS TABLE ===')
    const [users] = await connection.query('SELECT id, name, email FROM users')
    if (users.length > 0) {
      console.table(users)
    } else {
      console.log('No users found')
    }
    
    // Check participants table
    console.log('\n📋 === PARTICIPANTS TABLE ===')
    const [participants] = await connection.query('SELECT * FROM participants')
    if (participants.length > 0) {
      console.table(participants)
    } else {
      console.log('No participants found')
    }
    
    // Check votes table
    console.log('\n📋 === VOTES TABLE ===')
    const [votes] = await connection.query(`
      SELECT v.id, v.user_id, u.name as user_name, v.participant_id, p.name as participant_name
      FROM votes v
      LEFT JOIN users u ON v.user_id = u.id
      LEFT JOIN participants p ON v.participant_id = p.id
    `)
    if (votes.length > 0) {
      console.table(votes)
    } else {
      console.log('No votes found')
    }
    
    // Summary
    console.log('\n📊 === SUMMARY ===')
    console.log(`Total users: ${users.length}`)
    console.log(`Total participants: ${participants.length}`)
    console.log(`Total votes: ${votes.length}`)
    
    await connection.end()
    
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

checkDatabase()
