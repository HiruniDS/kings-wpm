const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    username: String,
    email: String,
    password: String,
    role: {
        type: String,
        enum: ["admin", "employee", "customer"],
        default: "customer"
    },
     profilePicture: {
    type: String, // store file path or URL
    default: ""   // optional default placeholder
  }
});

module.exports = mongoose.model("User", UserSchema);