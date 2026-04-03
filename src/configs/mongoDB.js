import "dotenv/config";
import mongoose from "mongoose";


const connectMongoDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "backendLedger"
    });
    console.log("MongoDB Connected Successfully"); 
    
  } catch (error) {
    console.log("MongoDB Connection Failed ", error); 
    process.exit(1);
  }
}

export default connectMongoDb;