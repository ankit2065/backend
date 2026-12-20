import mongoose from "mongoose";

export const condb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/newtest");
    console.log("database connected successfuly");
  } catch (error) {
    console.log(error);
  }
};
