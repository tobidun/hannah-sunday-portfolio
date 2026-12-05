import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  PERSONAL_INFO,
  SERVICES,
  SOCIAL_LINKS,
  STATS,
  SKILLS,
  TOOLS,
  PORTFOLIO_ITEMS,
} from "../utils/constants";

export type PortfolioRecord = {
  id: number;
  title: string;
  category: string;
  description: string;
  image?: string;
  images?: string[];
  video?: string;
  tags: string[];
  position?: number;
  published?: boolean;
};

export type SiteContent = {
  personal: typeof PERSONAL_INFO;
  hero: { badge: string; description: string };
  about: { heading: string; bio: string };
  social_links: typeof SOCIAL_LINKS;
  stats: typeof STATS;
  skills: string[];
  tools: string[];
  services: typeof SERVICES;
  portfolio: PortfolioRecord[];
};

const fallbackContent: SiteContent = {
  personal: PERSONAL_INFO,
  hero: {
    badge: "Available for Projects",
    description:
      "Transforming brands through strategic social media management and data-driven digital marketing campaigns that deliver real results.",
  },
  about: { heading: "Passionate About Digital Excellence", bio: PERSONAL_INFO.bio },
  social_links: SOCIAL_LINKS,
  stats: STATS,
  skills: SKILLS,
  tools: TOOLS,
  services: SERVICES,
  portfolio: PORTFOLIO_ITEMS,
};

const ContentContext = createContext<SiteContent>(fallbackContent);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(fallbackContent);

  useEffect(() => {
    fetch("/api/content")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load portfolio content");
        return response.json();
      })
      .then((data) => {
        setContent({
          personal: data.personal || fallbackContent.personal,
          hero: data.hero || fallbackContent.hero,
          about: data.about || fallbackContent.about,
          social_links: data.social_links || fallbackContent.social_links,
          stats: data.stats || fallbackContent.stats,
          skills: data.skills || fallbackContent.skills,
          tools: data.tools || fallbackContent.tools,
          services: data.services || fallbackContent.services,
          portfolio: data.portfolio || fallbackContent.portfolio,
        });
      })
      .catch(() => undefined);
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
