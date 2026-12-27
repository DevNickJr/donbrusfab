import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ProjectModel } from "@/app/models/ProjectModel";

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await connectToDatabase();
    if (!db) {
      return Response.json(
        { error: "MONGODB_URI is not configured in .env or .env.local." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const created = await ProjectModel.create(body);
    return Response.json(
      { project: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Create failed." },
      { status: 400 }
    );
  }
}
