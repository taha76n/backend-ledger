import mongoose from "mongoose";

const connectMongoDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "backendLedger"
    });

    mongoose.connection.on("connected", () => {
      console.log("MongoDB Connected Successfully");
    });

    mongoose.connection.on("error", () => {
      console.log("MongoDB Connection error: ", error);
    });
    
  } catch (error) {
    console.log("MongoDB Connection Failed ", error); 
    process.exit(1);
  }
}

export default connectMongoDb;