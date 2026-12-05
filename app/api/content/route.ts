import { NextResponse } from "next/server";
import { query } from "../../../server/db";

export async function GET() {
  const content = await query(
    `SELECT personal, hero, about, social_links, stats, skills, tools, services
     FROM site_content WHERE id = 1`
  );
  const projects = await query(
    `SELECT id, title, category, description, image, images, video, tags, position, published
     FROM portfolio_items
     WHERE published = TRUE
     ORDER BY position ASC, id ASC`
  );

  return NextResponse.json({ ...(content.rows[0] || {}), portfolio: projects.rows });
}
