import "dotenv/config";
import bcrypt from "bcryptjs";
import { query } from "./db";
import {
  PERSONAL_INFO,
  SERVICES,
  SOCIAL_LINKS,
  STATS,
  SKILLS,
  TOOLS,
  PORTFOLIO_ITEMS,
} from "../src/utils/constants";

export async function seed() {
  const email = process.env.ADMIN_EMAIL || "hannahsunday250@gmail.com";
  const password = process.env.ADMIN_PASSWORD || "change-this-password";
  const passwordHash = await bcrypt.hash(password, 12);

  await query(
    `INSERT INTO admin_users (email, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (email) DO NOTHING`,
    [email, passwordHash]
  );

  await query(
    `INSERT INTO site_content (id, personal, hero, about, social_links, stats, skills, tools, services)
     VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (id) DO NOTHING`,
    [
      JSON.stringify(PERSONAL_INFO),
      JSON.stringify({
        badge: "Available for Projects",
        description:
          "Transforming brands through strategic social media management and data-driven digital marketing campaigns that deliver real results.",
      }),
      JSON.stringify({ heading: "Passionate About Digital Excellence", bio: PERSONAL_INFO.bio }),
      JSON.stringify(SOCIAL_LINKS),
      JSON.stringify(STATS),
      JSON.stringify(SKILLS),
      JSON.stringify(TOOLS),
      JSON.stringify(SERVICES),
    ]
  );

  const existing = await query<{ count: string }>(
    "SELECT COUNT(*)::text AS count FROM portfolio_items"
  );
  if (existing.rows[0].count === "0") {
    for (const [position, item] of PORTFOLIO_ITEMS.entries()) {
      await query(
        `INSERT INTO portfolio_items
          (title, category, description, image, images, video, tags, position, published)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE)`,
        [
          item.title,
          item.category,
          item.description,
          item.image || null,
          JSON.stringify(item.images || []),
          item.video || null,
          JSON.stringify(item.tags),
          position,
        ]
      );
    }
  }
}

if (process.argv[1]?.endsWith("seed.ts") || process.argv[1]?.endsWith("seed.js")) {
  seed()
    .then(() => {
      console.log("Database seed ready.");
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
