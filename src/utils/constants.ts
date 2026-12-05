// Personal Information
export const PERSONAL_INFO = {
  name: "Hannah Sunday",
  title: "Social Media Manager & Digital Marketing Expert",
  location: "Abuja, Nigeria",
  email: "hannahsunday250@gmail.com",
  phone1: "08030460271",
  phone2: "08103912321",
  image: "/hannah-sunday.jpg",
  bio: "I'm a passionate social media manager and digital marketing expert specializing in creating compelling brand narratives and driving engagement across digital platforms. With a proven track record in content strategy, campaign management, and brand growth, I help businesses amplify their online presence and connect with their target audience.",
};

// Services
export const SERVICES = [
  {
    id: 1,
    title: "Social Media Management",
    description:
      "Strategic planning and management of social media platforms to build brand awareness and engage with your audience effectively.",
    icon: "Users",
  },
  {
    id: 2,
    title: "Content Strategy",
    description:
      "Developing compelling content strategies that resonate with your target audience and drive meaningful engagement.",
    icon: "FileText",
  },
  {
    id: 3,
    title: "Brand Growth",
    description:
      "Implementing data-driven strategies to accelerate brand growth and increase market visibility across digital channels.",
    icon: "TrendingUp",
  },
  {
    id: 4,
    title: "Digital Campaigns",
    description:
      "Creating and executing high-impact digital marketing campaigns that deliver measurable results and ROI.",
    icon: "Target",
  },
  {
    id: 5,
    title: "Analytics & Reporting",
    description:
      "Comprehensive analytics and performance reporting to track campaign success and optimize strategies.",
    icon: "BarChart",
  },
  {
    id: 6,
    title: "Community Management",
    description:
      "Building and nurturing online communities that foster brand loyalty and customer engagement.",
    icon: "MessageCircle",
  },
];

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image?: string;
  images?: string[];
  video?: string;
  tags: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Anli",
    category: "Brand Management",
    description:
      "Successfully launched and managed Anli's social presence and brand identity.",
    images: [
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623397/IMG_0498_qjiunf.jpg",
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623405/IMG_1985_w52pyy.jpg",
    ],
    video:
      "https://res.cloudinary.com/dwumyjict/video/upload/v1772623897/IMG_1986_rtgg8d.mov",
    tags: ["Brand Launch", "Social Media Management", "Content Creation"],
  },
  {
    id: 2,
    title: "Sage",
    category: "Social Media Strategy",
    description:
      "Executed a comprehensive content strategy for Sage, driving significant engagement.",
    images: [
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623409/IMG_0503_hedcvf.jpg",
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623398/IMG_0500_djixnj.jpg",
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623401/IMG_0501_gtxwsp.jpg",
      "https://res.cloudinary.com/dwumyjict/image/upload/v1772623398/IMG_0502_jbmj5t.jpg",
    ],
    video:
      "https://res.cloudinary.com/dwumyjict/video/upload/v1772623751/IMG_0499_meo7ej.mp4",
    tags: ["Content Strategy", "Digital Marketing", "Brand Identity"],
  },
];

// Social Media Links
export const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    url: "#",
    icon: "Linkedin",
  },
  {
    name: "Twitter",
    url: "#",
    icon: "Twitter",
  },
  {
    name: "Instagram",
    url: "#",
    icon: "Instagram",
  },
  {
    name: "Facebook",
    url: "#",
    icon: "Facebook",
  },
];

// Navigation Links
export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

// Stats/Achievements
export const STATS = [
  {
    value: "10+",
    label: "Projects Completed",
  },
  {
    value: "5+",
    label: "Happy Clients",
  },
  {
    value: "2+",
    label: "Years Experience",
  },
  {
    value: "10K+",
    label: "Reach Generated",
  },
];

// Skills
export const SKILLS = [
  "Social Media Strategy",
  "Content Creation",
  "Digital Marketing",
  "Brand Management",
  "Ad Campaign Optimization",
  "Community Engagement",
  "Analytics & Insights",
  "Visual Storytelling",
];

// Tools
export const TOOLS = [
  "CapCut",
  "Canva",
  "Meta Business Suite",
  "TikTok Ads Manager",
  "Slack",
  "Google Drive",
  "Google Sheets",
  "Instagram Insights",
  "Facebook Business Manager",
];
