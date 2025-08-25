const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing  = require("../Models/listing.js");

const MONGO_URL="mongodb://127.0.0.1:27017/KurtisDb";

main()
    .then(()=>{
        console.log("Conneted");
    })
    .catch((err)=>{
        console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async() =>{
    await Listing.deleteMany({});
    initData.data =  initData.data.map((obj)=>({...obj,owner:"684d1a1c48a1efb9885935bc"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();
