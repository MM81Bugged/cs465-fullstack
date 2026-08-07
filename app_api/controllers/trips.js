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

module.exports = {
    tripsList,
    tripsFindByCode
};
    