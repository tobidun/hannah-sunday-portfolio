import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import { query } from "./db";

const app = express();
const port = Number(process.env.PORT || 3001);
const jwtSecret = process.env.JWT_SECRET || "local-development-secret-change-me";

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

app.post("/api/admin/login", async (request, response) => {
  const { email, password } = request.body as { email?: string; password?: string };
  if (!email || !password) {
    return response.status(400).json({ error: "Email and password are required." });
  }

  const result = await query<{ id: number; email: string; password_hash: string }>(
    "SELECT id, email, password_hash FROM admin_users WHERE email = $1",
    [email]
  );

  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return response.status(401).json({ error: "Invalid email or password." });
  }

  const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, {
    expiresIn: "7d",
  });

  response.cookie("admin_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return response.json({ email: user.email });
});

app.get("/api/admin/cloudinary/signature", requireAdmin, (_request, response) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder = process.env.CLOUDINARY_FOLDER || "hannah-sunday-portfolio";

  if (!cloudName || !apiKey || !apiSecret) {
    return response.status(503).json({ error: "Cloudinary is not configured." });
  }

  const timestamp = Math.round(Date.now() / 1000);
  const signaturePayload = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signaturePayload).digest("hex");

  return response.json({ cloudName, apiKey, timestamp, signature, folder });
});

app.post("/api/admin/logout", (_request, response) => {
  response.clearCookie("admin_token");
  response.json({ ok: true });
});

function requireAdmin(
  request: express.Request,
  response: express.Response,
  next: express.NextFunction
) {
  const token = request.cookies.admin_token as string | undefined;
  if (!token) return response.status(401).json({ error: "Unauthorized." });

  try {
    jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return response.status(401).json({ error: "Unauthorized." });
  }
}

app.get("/api/admin/me", requireAdmin, async (request, response) => {
  const token = request.cookies.admin_token as string;
  const payload = jwt.verify(token, jwtSecret) as { email: string };
  response.json({ email: payload.email });
});

app.get("/api/content", async (_request, response) => {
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

  response.json({
    ...(content.rows[0] || {}),
    portfolio: projects.rows,
  });
});

app.get("/api/admin/content", requireAdmin, async (_request, response) => {
  const content = await query(
    `SELECT personal, hero, about, social_links, stats, skills, tools, services
     FROM site_content WHERE id = 1`
  );
  const projects = await query(
    `SELECT id, title, category, description, image, images, video, tags, position, published
     FROM portfolio_items
     ORDER BY position ASC, id ASC`
  );
  response.json({ ...(content.rows[0] || {}), portfolio: projects.rows });
});

app.put("/api/admin/content", requireAdmin, async (request, response) => {
  const body = request.body as {
    personal: unknown;
    hero: unknown;
    about: unknown;
    social_links: unknown;
    stats: unknown;
    skills: unknown;
    tools: unknown;
    services: unknown;
  };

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
  response.json({ ok: true });
});

app.post("/api/admin/portfolio", requireAdmin, async (request, response) => {
  const item = request.body;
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
  response.status(201).json(result.rows[0]);
});

app.put("/api/admin/portfolio/:id", requireAdmin, async (request, response) => {
  const item = request.body;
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
      request.params.id,
    ]
  );
  if (!result.rows[0]) return response.status(404).json({ error: "Project not found." });
  response.json(result.rows[0]);
});

app.delete("/api/admin/portfolio/:id", requireAdmin, async (request, response) => {
  await query("DELETE FROM portfolio_items WHERE id=$1", [request.params.id]);
  response.status(204).end();
});

if (process.env.NODE_ENV === "production") {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  app.use(express.static(path.resolve(directory, "../dist")));
  app.get("/{*path}", (_request, response) => {
    response.sendFile(path.resolve(directory, "../dist/index.html"));
  });
}

app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`);
});
