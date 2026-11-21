import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
  slug: string;
  eyebrow: string;
  title: string;
  lede: string;
  category: string;
  image: string;
  imageAlt: string;
  status: "published" | "draft" | "review";
  views: number;
  inquiries: number;
  ctaHeading: string;
  intro?: {
    eyebrow?: string;
    heading: string;
    body?: string;
    bullets?: string[];
  };
  features?: {
    eyebrow?: string;
    heading?: string;
    columns?: number;
    items?: { title: string; description?: string }[];
  };
  checklist?: {
    eyebrow?: string;
    heading?: string;
    items?: string[];
  };
  process?: {
    eyebrow?: string;
    heading?: string;
    steps?: { stepNumber: number; title: string; description: string }[];
  };
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    lede: { type: String, required: true },
    category: { type: String, default: "Solutions" },
    image: { type: String, default: "/media/service-default.jpg" },
    imageAlt: { type: String, default: "" },
    status: { type: String, enum: ["published", "draft", "review"], default: "published" },
    views: { type: Number, default: 0 },
    inquiries: { type: Number, default: 0 },
    ctaHeading: { type: String, default: "Ready to implement for your hospital?" },
    intro: {
      eyebrow: String,
      heading: String,
      body: String,
      bullets: [String],
    },
    features: {
      eyebrow: String,
      heading: String,
      columns: { type: Number, default: 3 },
      items: [{ title: String, description: String }],
    },
    checklist: {
      eyebrow: String,
      heading: String,
      items: [String],
    },
    process: {
      eyebrow: String,
      heading: String,
      steps: [{ stepNumber: Number, title: String, description: String }],
    },
  },
  { timestamps: true }
);

export const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
