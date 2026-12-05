import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "Hannah Sunday | Social Media Manager & Digital Marketing Expert",
  description:
    "Strategic social media management and data-driven digital marketing campaigns.",
  openGraph: {
    title: "Hannah Sunday | Social Media Manager & Digital Marketing Expert",
    description: "Strategic social media management and data-driven digital marketing campaigns.",
    images: ["/hannah-sunday.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hannah Sunday | Social Media Manager & Digital Marketing Expert",
    description: "Strategic social media management and data-driven digital marketing campaigns.",
    images: ["/hannah-sunday.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
