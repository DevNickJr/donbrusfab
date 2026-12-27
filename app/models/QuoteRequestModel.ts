import mongoose, { Schema, type Model } from "mongoose";

export type QuoteStatus =
  | "New"
  | "Reviewed"
  | "Site Visit Scheduled"
  | "Quoted"
  | "Completed";

export interface IQuoteRequestDoc {
  referenceId: string;
  fullName: string;
  phone: string;
  email?: string;
  location: string;
  service: string;
  dimensions?: string;
  notes?: string;
  planFileName?: string;
  planFileUrl?: string;
  status: QuoteStatus;
  createdAt?: Date;
}

const QuoteRequestSchema = new Schema<IQuoteRequestDoc>(
  {
    referenceId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    location: { type: String, required: true },
    service: { type: String, required: true },
    dimensions: { type: String, default: "" },
    notes: { type: String, default: "" },
    planFileName: { type: String },
    planFileUrl: { type: String },
    status: {
      type: String,
      enum: [
        "New",
        "Reviewed",
        "Site Visit Scheduled",
        "Quoted",
        "Completed",
      ],
      default: "New",
    },
  },
  { timestamps: true }
);

export const QuoteRequestModel: Model<IQuoteRequestDoc> =
  mongoose.models.QuoteRequest ||
  mongoose.model<IQuoteRequestDoc>("QuoteRequest", QuoteRequestSchema);
