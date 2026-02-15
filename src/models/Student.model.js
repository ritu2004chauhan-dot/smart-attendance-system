import mongoose, { Schema, model, models } from "mongoose";

const StudentSchema = new Schema(
  {
    rollNumber: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    email: {
      type: String,
      lowercase: true,
    },
    phone: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

StudentSchema.index({ classId: 1 });

export const Student =
  models.Student || model("Student", StudentSchema);
