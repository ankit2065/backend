import mongoose, { model, Schema } from "mongoose";

const useSchema = new Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: false,
  },
  email: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },
});

export const usermodel = model("User", useSchema);
