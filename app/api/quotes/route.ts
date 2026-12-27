import type { NextRequest } from "next/server";
import { connectToDatabase } from "@/app/lib/mongodb";
import { QuoteRequestModel } from "@/app/models/QuoteRequestModel";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const referenceId = `DF-${Math.floor(100000 + Math.random() * 900000)}`;

    const db = await connectToDatabase();
    if (db) {
      const created = await QuoteRequestModel.create({
        ...body,
        referenceId,
        status: "New",
      });
      return Response.json(
        {
          source: "mongodb",
          referenceId,
          quote: { ...created.toObject(), id: String(created._id) },
        },
        { status: 201 }
      );
    }

    // Graceful fallback when MONGODB_URI is not configured yet
    return Response.json(
      {
        source: "local-preview",
        referenceId,
        quote: {
          ...body,
          referenceId,
          status: "New",
          id: referenceId,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return Response.json(
      {
        error:
          err instanceof Error ? err.message : "Unable to submit quote request.",
      },
      { status: 400 }
    );
  }
}
