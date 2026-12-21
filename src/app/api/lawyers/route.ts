import { NextResponse } from "next/server";
import { filterLawyers } from "../../../lib/lawyers";

const MAX_PARAM_LENGTH = 100;

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const practiceArea = searchParams.get("practice") ?? "";
  const location = searchParams.get("location") ?? "";

  if (
    query.length > MAX_PARAM_LENGTH ||
    practiceArea.length > MAX_PARAM_LENGTH ||
    location.length > MAX_PARAM_LENGTH
  ) {
    return NextResponse.json(
      { error: "Filter parameters must be 100 characters or fewer." },
      { status: 400 },
    );
  }

  const lawyers = filterLawyers({ query, practiceArea, location });

  return NextResponse.json({
    lawyers,
    total: lawyers.length,
    dataMode: "demonstration",
    filters: {
      q: query.trim(),
      practice: practiceArea.trim(),
      location: location.trim(),
    },
  });
}
