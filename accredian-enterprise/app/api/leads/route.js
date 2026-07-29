import { NextResponse } from "next/server";

// NOTE: This is an in-memory mock store for the assignment.
// Serverless functions on Vercel are stateless between invocations,
// so this resets often - swap in a real database (Postgres, Supabase,
// Airtable, etc.) for production use.
const leads = [];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company, teamSize, message } = body || {};

  if (!name || !email || !company) {
    return NextResponse.json(
      { error: "Name, work email, and company are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const lead = {
    id: Date.now().toString(36),
    name,
    email,
    company,
    teamSize: teamSize || "Not specified",
    message: message || "",
    createdAt: new Date().toISOString(),
  };

  leads.push(lead);

  return NextResponse.json({ success: true, lead }, { status: 201 });
}

export async function GET() {
  // Simple way to sanity-check submissions during development.
  return NextResponse.json({ count: leads.length, leads });
}
