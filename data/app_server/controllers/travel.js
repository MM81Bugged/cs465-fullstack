/* OLD CODE BEFORE API USAGE
// The fs module is built into Node.js.
// It allows the application to read files from the project.
var fs = require('fs');

// This reads the trips.json file as text using UTF-8.
// JSON.parse converts the JSON text into JavaScript trip objects.
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);
*/
/* GET travel view 
const travel = (req, res) => {

  // res.render loads the travel.hbs template.
  // The trips variable is also passed to the template
  // so Handlebars can loop through the trip data.
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: trips
  });
};*/
const tripsEndpoint = 'http://localhost:3000/api/trips'; 
const options = { 
method: 'GET', 
headers: { 
'Accept': 'application/json' 
} 
} 

// var fs = require('fs');
// var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const travel = async function (req, res, next) {
  // console.log('TRAVEL CONTROLLER BEGIN');

  await fetch(tripsEndpoint, options)
    .then(res => res.json())
    .then((json) => {
      let message = null;
      if (!(json instanceof Array)) {
        message = 'API lookup error';
        json = [];
      } else
        if (!json.length) {
          message = 'No trips exisyt in our database';
        }
      res.render('travel', {
        title: 'Travlr Getaways',
        trips: json,
        message
        
      });
    })
    .catch((err) => res.status(500).send(err.message));
};

module.exports = {
  travel
};