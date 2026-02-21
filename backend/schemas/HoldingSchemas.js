const {Schema} =require("mongoose");
const HoldingSchemas=new Schema({
    name: String,
    qty: Number,
  
    price: Number,
    net: String,
    day: String,

})

module.exports={HoldingSchemas}