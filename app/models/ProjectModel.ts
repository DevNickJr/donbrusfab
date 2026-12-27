import mongoose, { Schema, type Model } from "mongoose";

export interface IProjectDoc {
  title: string;
  category:
    | "Windows"
    | "Automatic/Manual Doors"
    | "Full Building Projects"
    | "Electrical/Solar";
  location: string;
  year: string;
  scope: string;
  specs: string;
  image: string;
  featured?: boolean;
  createdAt?: Date;
}

const ProjectSchema = new Schema<IProjectDoc>(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Windows",
        "Automatic/Manual Doors",
        "Full Building Projects",
        "Electrical/Solar",
      ],
      required: true,
    },
    location: { type: String, required: true },
    year: { type: String, default: "2026" },
    scope: { type: String, required: true },
    specs: { type: String, required: true },
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ProjectModel: Model<IProjectDoc> =
  mongoose.models.Project ||
  mongoose.model<IProjectDoc>("Project", ProjectSchema);
