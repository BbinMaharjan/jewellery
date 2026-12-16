const mongoose = require('mongoose');

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/jewellers';
  console.log('Connecting to:', uri);
  
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    console.log('Connection state:', mongoose.connection.readyState);
    
    // Close connection
    await mongoose.connection.close();
    console.log('Disconnected');
  } catch (err) {
    console.error('Connection error:', err.message);
    process.exit(1);
  }
}

main();