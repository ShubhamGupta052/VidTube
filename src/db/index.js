import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const connnectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URL}/${DB_NAME}`,
    );
    console.log(
      `\n MongoDB connected!!! DB host:${connnectionInstance.connection.host}`,
    );
  } catch (error) {
    console.error("Connection error");
    process.exit(1);
  }
};

export default connectDB;
