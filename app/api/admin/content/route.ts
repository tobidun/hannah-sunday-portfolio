import { NextRequest, NextResponse } from "next/server";
import { query } from "../../../../server/db";
import { isAdmin } from "../auth";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const content = await query(
    `SELECT personal, hero, about, social_links, stats, skills, tools, services
     FROM site_content WHERE id = 1`
  );
  const projects = await query(
    `SELECT id, title, category, description, image, images, video, tags, position, published
     FROM portfolio_items
     ORDER BY position ASC, id ASC`
  );
  return NextResponse.json({ ...(content.rows[0] || {}), portfolio: projects.rows });
}

export async function PUT(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const body = await request.json();

  await query(
    `UPDATE site_content SET
       personal = $1, hero = $2, about = $3, social_links = $4,
       stats = $5, skills = $6, tools = $7, services = $8,
       updated_at = NOW()
     WHERE id = 1`,
    [
      JSON.stringify(body.personal),
      JSON.stringify(body.hero),
      JSON.stringify(body.about),
      JSON.stringify(body.social_links),
      JSON.stringify(body.stats),
      JSON.stringify(body.skills),
      JSON.stringify(body.tools),
      JSON.stringify(body.services),
    ]
  );
  return NextResponse.json({ ok: true });
}
