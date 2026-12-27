import { SERVICES } from "@/app/data/services-data";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ServiceModel } from "@/app/models/ServiceModel";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const docs = await ServiceModel.find().sort({ priority: 1 }).lean();
      if (docs.length > 0) {
        return Response.json({
          source: "mongodb",
          services: docs.map((d) => ({ ...d, id: String(d._id) })),
        });
      }
    }
  } catch {
    // Fall back to curated static services
  }

  return Response.json({ source: "static", services: SERVICES });
}
