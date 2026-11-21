import mongoose, { Schema, Document, Model } from "mongoose";

export interface IArticleBlock {
  type: "p" | "h" | "li";
  text: string;
}

export interface IArticle extends Document {
  slug: string;
  title: string;
  excerpt: string;
  blocks: IArticleBlock[];
  author?: string;
  published: boolean;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const ArticleSchema = new Schema<IArticle>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    blocks: [
      {
        type: { type: String, enum: ["p", "h", "li"], required: true },
        text: { type: String, required: true },
      },
    ],
    author: { type: String, default: "Medicon Editorial Team" },
    published: { type: Boolean, default: true },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Article: Model<IArticle> =
  mongoose.models.Article || mongoose.model<IArticle>("Article", ArticleSchema);
