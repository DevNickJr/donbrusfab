import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { ServiceModel } from "@/app/models/ServiceModel";

export async function PATCH(
  request: NextRequest,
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

    const body = await request.json();
    const updated = await ServiceModel.findByIdAndUpdate(id, body, {
      new: true,
    }).lean();
    if (!updated) {
      return Response.json({ error: "Service not found." }, { status: 404 });
    }
    return Response.json({
      service: { ...updated, id: String(updated._id) },
    });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Update failed." },
      { status: 400 }
    );
  }
}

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

    const deleted = await ServiceModel.findByIdAndDelete(id);
    if (!deleted) {
      return Response.json({ error: "Service not found." }, { status: 404 });
    }
    return Response.json({ deleted: true });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Delete failed." },
      { status: 400 }
    );
  }
}
