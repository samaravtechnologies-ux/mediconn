import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInquiry extends Document {
  inquiryCode: string;
  hospitalName: string;
  contactPerson: string;
  email: string;
  phone: string;
  serviceRequested: string;
  bedsCount: string;
  city: string;
  status: "New" | "Contacted" | "Proposal Sent" | "Onboarding";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    inquiryCode: { type: String, required: true, unique: true, index: true },
    hospitalName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    serviceRequested: { type: String, required: true },
    bedsCount: { type: String, default: "50-100 Beds" },
    city: { type: String, required: true },
    status: {
      type: String,
      enum: ["New", "Contacted", "Proposal Sent", "Onboarding"],
      default: "New",
      index: true,
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
