import { NextResponse } from "next/server";
import { buildEnquiryReference, validateEnquiryInput } from "../../../lib/enquiries";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const validation = validateEnquiryInput(body);
  if (!validation.valid) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: validation.errors },
      { status: 400 },
    );
  }

  const now = new Date();
  return NextResponse.json(
    {
      status: "accepted",
      persistence: "demonstration-only",
      referenceId: buildEnquiryReference(now),
      submittedAt: now.toISOString(),
      enquiry: validation.data,
    },
    { status: 201 },
  );
}
