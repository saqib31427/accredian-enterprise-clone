import { NextResponse } from "next/server";

const PROGRAMS = [
  {
    id: "gen-ai",
    name: "AI & Generative AI",
    partner: "IIT Kanpur",
    description: "From prompt design to production LLM systems, for builders and their managers alike.",
  },
  {
    id: "data-science",
    name: "Data Science & Analytics",
    partner: "IIM Lucknow",
    description: "Statistics, ML, and decision science taught by faculty who still consult in industry.",
  },
  {
    id: "product",
    name: "Product Management",
    partner: "IIM Visakhapatnam",
    description: "Discovery, roadmapping, and stakeholder craft for first-time and senior PMs.",
  },
  {
    id: "leadership",
    name: "CXO Leadership",
    partner: "XLRI Jamshedpur",
    description: "Strategy, org design, and change management for CEOs, CTOs, and CHROs.",
  },
  {
    id: "fintech",
    name: "Fintech & Risk",
    partner: "SP Jain SGM",
    description: "Regulatory, credit, and product fundamentals for teams shipping financial products.",
  },
  {
    id: "operations",
    name: "Digital Operations",
    partner: "IIM Tiruchirappalli",
    description: "Process excellence and digital transformation for operations leaders.",
  },
];

// Mock endpoint: in a real deployment this would read from a database
// or an internal Accredian programs service.
export async function GET() {
  return NextResponse.json({ programs: PROGRAMS });
}
