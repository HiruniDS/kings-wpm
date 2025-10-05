const mongoose = require("mongoose");

const floralDecorSchema = new mongoose.Schema({
    itemCode:String,
    name:String,
    type:{type:String,
        enum:["entranceArch", "nameBoard", "setteBack", "sette",
            "tableDecor", "poruwa", "dinningTable", "cakeTable", "asherTable",
            "champagneFountain", "milkFountain", "oilLamp", "carDecor"]
    },
    price: Number,
    manufactureCost: Number,
    size: String,
    availability: {type: Boolean, default:true},
    images: [String],
    createdAt:{ type: Date, default: Date.now }
});
module.exports = mongoose.model("FloralDecor", floralDecorSchema);