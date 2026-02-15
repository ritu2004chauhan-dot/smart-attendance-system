import mongoose, { Schema, model, models } from "mongoose";

const AttendanceLogSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
    },
    method: {
      type: String,
      enum: ["MANUAL", "QR", "FACE"],
      default: "MANUAL",
    },
    status: {
      type: String,
      enum: ["PRESENT"],
      default: "PRESENT",
    },
    meta: {
      deviceId: String,
      ipAddress: String,
    },
  },
  { timestamps: true }
);

AttendanceLogSchema.index({ studentId: 1, date: 1 });

export const AttendanceLog =
  models.AttendanceLog || model("AttendanceLog", AttendanceLogSchema);
