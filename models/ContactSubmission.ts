import mongoose, { Schema, Document, Model } from "mongoose";

export interface IContactSubmission extends Document {
  senderName: string;
  organization: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  status: "New" | "In Review" | "Resolved";
  createdAt: Date;
  updatedAt: Date;
}

const ContactSubmissionSchema = new Schema<IContactSubmission>(
  {
    senderName: { type: String, required: true },
    organization: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    topic: { type: String, default: "General" },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["New", "In Review", "Resolved"],
      default: "New",
      index: true,
    },
  },
  { timestamps: true }
);

export const ContactSubmission: Model<IContactSubmission> =
  mongoose.models.ContactSubmission ||
  mongoose.model<IContactSubmission>("ContactSubmission", ContactSubmissionSchema);
