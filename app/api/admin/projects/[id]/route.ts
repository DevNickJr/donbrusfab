import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ProjectModel } from "@/app/models/ProjectModel";

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const db = await connectToDatabase();
    if (!db) {
      return Response.json(
        { error: "MONGODB_URI is not configured." },
        { status: 503 }
      );
    }

    const deleted = await ProjectModel.findByIdAndDelete(id);
    if (!deleted) {
      return Response.json({ error: "Project not found." }, { status: 404 });
    }
    return Response.json({ deleted: true });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Delete failed." },
      { status: 400 }
    );
  }
}
