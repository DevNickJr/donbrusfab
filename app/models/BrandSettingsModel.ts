import mongoose, { Schema, type Model } from "mongoose";

export interface IBrandSettingsDoc {
  key: string;
  name: string;
  shortMark: string;
  legalName: string;
  tagline: string;
  city: string;
  country: string;
  address: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  hours: string;
  leadershipSummary: string;
  updatedAt?: Date;
}

const BrandSettingsSchema = new Schema<IBrandSettingsDoc>(
  {
    key: { type: String, default: "primary", unique: true },
    name: { type: String, required: true },
    shortMark: { type: String, required: true },
    legalName: { type: String, required: true },
    tagline: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    address: { type: String, required: true },
    whatsappNumber: { type: String, required: true },
    phoneDisplay: { type: String, required: true },
    email: { type: String, required: true },
    hours: { type: String, required: true },
    leadershipSummary: { type: String, required: true },
  },
  { timestamps: true }
);

export const BrandSettingsModel: Model<IBrandSettingsDoc> =
  mongoose.models.BrandSettings ||
  mongoose.model<IBrandSettingsDoc>("BrandSettings", BrandSettingsSchema);
