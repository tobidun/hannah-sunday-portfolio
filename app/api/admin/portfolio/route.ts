import { NextRequest, NextResponse } from "next/server";
import { query } from "../../../../server/db";
import { isAdmin } from "../auth";

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const item = await request.json();

  const result = await query(
    `INSERT INTO portfolio_items
      (title, category, description, image, images, video, tags, position, published)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     RETURNING *`,
    [
      item.title,
      item.category,
      item.description,
      item.image || null,
      JSON.stringify(item.images || []),
      item.video || null,
      JSON.stringify(item.tags || []),
      item.position || 0,
      item.published !== false,
    ]
  );
  return NextResponse.json(result.rows[0], { status: 201 });
}
