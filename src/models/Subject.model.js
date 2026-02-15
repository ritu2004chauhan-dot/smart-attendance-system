import mongoose, { Schema, model, models } from "mongoose";

const SubjectSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
  },
  { timestamps: true }
);

export const Subject =
  models.Subject || model("Subject", SubjectSchema);
