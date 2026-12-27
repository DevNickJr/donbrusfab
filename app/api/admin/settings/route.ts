import type { NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/app/lib/admin-auth";
import { connectToDatabase } from "@/app/lib/mongodb";
import { BrandSettingsModel } from "@/app/models/BrandSettingsModel";

export async function PATCH(request: NextRequest) {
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
    const updated = await BrandSettingsModel.findOneAndUpdate(
      { key: "primary" },
      { ...body, key: "primary" },
      { upsert: true, new: true }
    ).lean();

    return Response.json({
      settings: { ...updated, id: String(updated._id) },
    });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "Update failed." },
      { status: 400 }
    );
  }
}
