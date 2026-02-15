import mongoose, { Schema, model, models } from "mongoose";

const AttendanceRecordSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    status: {
      type: String,
      enum: ["PRESENT", "ABSENT", "LATE"],
      required: true,
    },
  },
  { _id: false }
);

const AttendanceSchema = new Schema(
  {
    classId: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
    },
    date: {
      type: Date,
      required: true,
    },
    records: {
      type: [AttendanceRecordSchema],
      required: true,
    },
    takenBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
  },
  { timestamps: true }
);

AttendanceSchema.index({ classId: 1, date: 1 });

export const Attendance =
  models.Attendance || model("Attendance", AttendanceSchema);
