import { Schema, model, Document } from "mongoose";

export type LeadStatus = "new" | "contacted" | "qualified" | "lost";
export type LeadSource = "website" | "instagram" | "referral";

export interface ILead extends Document {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdAt: Date;
  updatedAt: Date;
}

const leadSchema = new Schema<ILead>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "lost"],
      default: "new"
    },
    source: {
      type: String,
      enum: ["website", "instagram", "referral"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

leadSchema.index({ status: 1 });
leadSchema.index({ source: 1 });
leadSchema.index({ createdAt: -1 });
leadSchema.index({ name: 1 });
leadSchema.index({ email: 1 });

leadSchema.index({ status: 1, source: 1, createdAt: -1 });

const Lead = model<ILead>("Lead", leadSchema);

export default Lead;