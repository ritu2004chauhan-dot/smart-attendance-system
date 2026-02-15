import mongoose, { Schema, model, models } from "mongoose";

const ClassSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    section: {
      type: String,
    },
    academicYear: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Class =
  models.Class || model("Class", ClassSchema);
