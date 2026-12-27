import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { isFirebaseConfigured } from "@/app/lib/firebase";
import { connectToDatabase, isMongoConfigured } from "@/app/lib/mongodb";
import { ProjectModel } from "@/app/models/ProjectModel";
import { QuoteRequestModel } from "@/app/models/QuoteRequestModel";
import { ServiceModel } from "@/app/models/ServiceModel";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const mongoConfigured = isMongoConfigured();
  const firebaseConfigured = isFirebaseConfigured();

  try {
    const db = await connectToDatabase();
    if (!db) {
      return Response.json({
        mongoConnected: false,
        mongoConfigured,
        firebaseConfigured,
        stats: {
          projectCount: 0,
          serviceCount: 0,
          quoteCount: 0,
          newQuoteCount: 0,
        },
        quotes: [],
      });
    }

    const [projectCount, serviceCount, quotes] = await Promise.all([
      ProjectModel.countDocuments(),
      ServiceModel.countDocuments(),
      QuoteRequestModel.find().sort({ createdAt: -1 }).lean(),
    ]);

    const newQuoteCount = quotes.filter((q) => q.status === "New").length;

    return Response.json({
      mongoConnected: true,
      mongoConfigured,
      firebaseConfigured,
      stats: {
        projectCount,
        serviceCount,
        quoteCount: quotes.length,
        newQuoteCount,
      },
      quotes: quotes.map((q) => ({ ...q, id: String(q._id) })),
    });
  } catch (err) {
    return Response.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load admin overview.",
      },
      { status: 500 }
    );
  }
}
