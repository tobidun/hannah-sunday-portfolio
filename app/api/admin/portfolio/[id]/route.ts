import { NextRequest, NextResponse } from "next/server";
import { query } from "../../../../../server/db";
import { isAdmin } from "../../auth";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const { id } = await context.params;
  const item = await request.json();

  const result = await query(
    `UPDATE portfolio_items SET
       title=$1, category=$2, description=$3, image=$4, images=$5,
       video=$6, tags=$7, position=$8, published=$9, updated_at=NOW()
     WHERE id=$10 RETURNING *`,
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
      id,
    ]
  );
  if (!result.rows[0]) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json(result.rows[0]);
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const { id } = await context.params;
  await query("DELETE FROM portfolio_items WHERE id=$1", [id]);
  return new NextResponse(null, { status: 204 });
}
