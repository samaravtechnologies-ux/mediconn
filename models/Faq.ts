import mongoose, { Schema, Document, Model } from "mongoose";

export interface IFaqItem {
  q: string;
  a: string;
}

export interface IFaqGroup extends Document {
  slug: string;
  title: string;
  items: IFaqItem[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const FaqGroupSchema = new Schema<IFaqGroup>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    items: [
      {
        q: { type: String, required: true },
        a: { type: String, required: true },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FaqGroup: Model<IFaqGroup> =
  mongoose.models.FaqGroup || mongoose.model<IFaqGroup>("FaqGroup", FaqGroupSchema);
