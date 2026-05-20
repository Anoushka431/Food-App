const mongoose = require('mongoose')

//schema
const userSchema = new mongoose.Schema({
    userName : {
        type:String,
        required : [true, 'user name is required']
    },
    email : {
        type:String,
        required : [true, 'email is required'],
        unique: true
    },
    password : {
        type:String,
        required : [true, 'password is required']
    },
    address : {
        type:Array
    },
    phone : {
        type:String,
        required : [true, 'phone number is required']
    },
    usertype: {
        type:String,
        required : [true, 'user type is required'],
        default:'client',
        enum:['client','admin','vendor','driver']
    },
    profile: {
        type:String,
        default:'https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png'
    },
    answer:{
        type:String,
        required:[true,'Answer is required']
    },
},{timestamps:true})

module.exports = mongoose.model('User',userSchema)