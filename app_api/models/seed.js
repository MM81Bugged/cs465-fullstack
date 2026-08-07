// Bring in the DB connection and the Trip scheme
const Mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from the JSON file
var fs = require('fs');
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

// delete any existing records, then insert seed data
const seedDB = async () => {
  try {
    await Trip.deleteMany({});
    console.log('Existing trips deleted');
    await Trip.insertMany(trips);
    console.log('Seed data inserted');
  } catch (err) {
    console.error('Error occurred while seeding the database:', err);
  }
};

// Close the MongoDB connection and exit
seedDB().then(async () => {
  await Mongoose.connection.close();
  console.log('MongoDB connection closed');
  process.exit(0);
});