// The fs module is built into Node.js.
// It allows the application to read files from the project.
var fs = require('fs');

// This reads the trips.json file as text using UTF-8.
// JSON.parse converts the JSON text into JavaScript trip objects.
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

/* GET travel view */
const travel = (req, res) => {

  // res.render loads the travel.hbs template.
  // The trips variable is also passed to the template
  // so Handlebars can loop through the trip data.
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: trips
  });
};

// Exporting travel allows the route file
// to use this controller function.
module.exports = {
  travel
};