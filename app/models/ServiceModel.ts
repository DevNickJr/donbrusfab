import mongoose, { Schema, type Model } from "mongoose";

export interface IServiceDoc {
  priority: string;
  tier:
    | "Primary Focus"
    | "Core Specialty"
    | "Turnkey Management"
    | "Engineering Add-On";
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  iconName: "layers" | "door" | "building" | "zap";
  featured?: boolean;
  createdAt?: Date;
}

const ServiceSchema = new Schema<IServiceDoc>(
  {
    priority: { type: String, default: "01" },
    tier: {
      type: String,
      enum: [
        "Primary Focus",
        "Core Specialty",
        "Turnkey Management",
        "Engineering Add-On",
      ],
      default: "Primary Focus",
    },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    description: { type: String, required: true },
    specs: { type: [String], default: [] },
    iconName: {
      type: String,
      enum: ["layers", "door", "building", "zap"],
      default: "layers",
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ServiceModel: Model<IServiceDoc> =
  mongoose.models.Service ||
  mongoose.model<IServiceDoc>("Service", ServiceSchema);
