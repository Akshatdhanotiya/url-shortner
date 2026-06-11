const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        required: true,
        unique: true
    },
    redirectId: {
        type: String,
        required: true
    },

    veiwHistory: 
        [{timestamp :{
             type:Number}
            }
        ],
}, { timestamps: true });

const URL = mongoose.model('Url', urlSchema);

module.exports = URL;