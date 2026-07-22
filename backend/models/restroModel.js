const mongoose = require('mongoose');

const restroSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,"title is required"]
    },
    code:{
        type:String,
        required:true,
        unique:true
    },
    imageUrl:{
        type:String
    },
    foods:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"food"
    }],
    time:{
        type:String
    },
    pickup:{
        type:Boolean,
        default:true
    },
    delivery:{
        type:Boolean,
        default:true
    },
    isOpen:{
        type:Boolean,
        default:true
    },
    logoUrl:{
        type:String
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        default:1
    },
    ratingCount:{type:Number},
    
    coords:{
        
        latitude:{type:Number},
        latitudeDelta:{type:Number},
        longitude:{type:Number},
        longitudeDelta:{type:Number},
        address:{type:String},
        
    }
},{timestamps:true});

module.exports = mongoose.model('Resturant', restroSchema);