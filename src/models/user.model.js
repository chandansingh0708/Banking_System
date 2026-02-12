const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const user = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is Required for creating account!!"],
    },

    email: {
        type: String,
        required: [true, "Email is Compulsory..."],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please enter a valid email"
        ]
    },

    password: {
        type: String,
        required: [true, "Please Enter Password to proceed.."],
        minlength: [10, "Password must be at least 10 characters"],
        match: [
            /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{10,}$/,
            "Password must contain uppercase, lowercase, number, and special character"
        ],
        select: false
    }
},
{ timestamps: true }   
);


user.pre("save", async function (next) {

    if (!this.isModified("password")) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 10);
    next();
});

module.exports = mongoose.model("User", user);
