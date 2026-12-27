import { BRAND_CONFIG } from "@/app/config/brand";
import { connectToDatabase } from "@/app/lib/mongodb";
import { BrandSettingsModel } from "@/app/models/BrandSettingsModel";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const doc = await BrandSettingsModel.findOne({ key: "primary" }).lean();
      if (doc) {
        return Response.json({
          source: "mongodb",
          settings: { ...doc, id: String(doc._id) },
        });
      }
    }
  } catch {
    // Fall back to static BRAND_CONFIG
  }

  return Response.json({
    source: "static",
    settings: {
      name: BRAND_CONFIG.name,
      shortMark: BRAND_CONFIG.shortMark,
      legalName: BRAND_CONFIG.legalName,
      tagline: BRAND_CONFIG.tagline,
      city: BRAND_CONFIG.location.city,
      country: BRAND_CONFIG.location.country,
      address: BRAND_CONFIG.location.address,
      whatsappNumber: BRAND_CONFIG.contact.whatsappNumber,
      phoneDisplay: BRAND_CONFIG.contact.phoneDisplay,
      email: BRAND_CONFIG.contact.email,
      hours: BRAND_CONFIG.contact.hours,
      leadershipSummary: BRAND_CONFIG.leadership.summary,
    },
  });
}
