import type { NextRequest } from "next/server";
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
} from "@/app/data/services-data";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ProjectModel } from "@/app/models/ProjectModel";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  try {
    const db = await connectToDatabase();
    if (db) {
      const docs =
        category && category !== "All"
          ? await ProjectModel.find({ category: category as ProjectCategory })
              .sort({ createdAt: -1 })
              .lean()
          : await ProjectModel.find().sort({ createdAt: -1 }).lean();

      if (docs.length > 0) {
        return Response.json({
          source: "mongodb",
          projects: docs.map((d) => ({ ...d, id: String(d._id) })),
        });
      }
    }
  } catch {
    // Fall back to curated static portfolio items
  }

  const projects =
    category && category !== "All"
      ? PORTFOLIO_PROJECTS.filter((p) => p.category === category)
      : PORTFOLIO_PROJECTS;

  return Response.json({ source: "static", projects });
}
