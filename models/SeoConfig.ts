import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISeoConfig extends Document {
  route: string; // e.g. "home", "about-medicon", "contact-2", "faq", "blog", service slugs, "default"
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const SeoConfigSchema = new Schema<ISeoConfig>(
  {
    route: { type: String, required: true, unique: true, index: true },
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    metaKeywords: { type: [String], default: [] },
    ogTitle: { type: String, default: "" },
    ogDescription: { type: String, default: "" },
    ogImage: { type: String, default: "/media/banners/medicon-portfolio-2026-cover.png" },
    canonical: { type: String, default: "" },
    noIndex: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const SeoConfig: Model<ISeoConfig> =
  mongoose.models.SeoConfig || mongoose.model<ISeoConfig>("SeoConfig", SeoConfigSchema);
