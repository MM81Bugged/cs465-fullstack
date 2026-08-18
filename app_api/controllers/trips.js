const mongoose = require('mongoose');
const Trip = require('../models/travlr');  
//register model
const Model = mongoose.model('trips');

// Get: /trips - lists alll the trips
// Regardless of outcome, response must include HTML status code
// and Json message to the requesting client

const tripsList = async (req, res) => {
    const q = await Model
        .find({}) // no filter, return all records
        .exec({});

        // Uncomment the folowinng line to show the results of querey
        // on the console
        // console.log(q);

    if(!q)
    { // Database returned no data
        return res
            .status(404)
            .json({
                "message": "No trips found"
            });
    }  
    else { // return resulting trip list
        return res
            .status(200)
            .json(q);
        }
};

const tripsFindByCode = async (req, res) => {
    const q = await Model
        .find({'code': req.params.tripscode}) // Return single record
        .exec({});

        // Uncomment the folowinng line to show the results of querey
        // on the console
        // console.log(q);

    if(!q)
    { // Database returned no data
        return res
            .status(404)
            .json({
                "message": "No trips found"
            });
    }  
    else { // return resulting trip list
        return res
            .status(200)
            .json(q);
        }
};

// Post: /trips - adds a new trip
// Regardless of outcome, must include html status code
// and JSON message
const tripsAddTrip = async (req, res) => {
    console.log(req.body);

    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description

    });

    const q = await newTrip.save();
        if(!q)
        { //Database returned no data
            return res
                .status(400)
                .json({
                    "message": "Error adding trip"
                });
        }
        else
        { // Return new Trip
            return res
                .status(201)
                .json(q);
        }

};

// PUT: /trips/:tripCode - Adds a new Trip 
// Regardless of outcome, response must include HTML status 
// code and JSON message to the requesting client 
const tripsUpdateTrip = async(req, res) => { 
 
    // Uncomment for debugging 
    console.log(req.params); 
    console.log(req.body); 
 
    const q = await Model 
        .findOneAndUpdate( 
            { 'code' : req.params.tripscode }, 
            { 
                code: req.body.code, 
                name: req.body.name, 
                length: req.body.length, 
                start: req.body.start, 
                resort: req.body.resort, 
                perPerson: req.body.perPerson, 
                image: req.body.image, 
                description: req.body.description 
            }  
        ) 
        .exec(); 
         
        if(!q) 
        { // Database returned no data 
            return res 
                .status(400) 
                .json(err);
                } else { // Return resulting updated trip 
            return res 
                .status(201) 
                .json(q); 
        }     
                
        // Uncomment the following line to show results of operation 
        // on the console 
        // console.log(q); 
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};
    