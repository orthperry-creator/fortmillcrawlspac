export type FaqLink = {
  href: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  links?: FaqLink[];
};

export type ContentSection = {
  heading: string;
  body: string[];
};

export type ServicePage = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  h1: string;
  quickAnswer: string;
  intro: string[];
  keywords: string[];
  sections: ContentSection[];
  includes: string[];
  signs: string[];
  faqs: FaqItem[];
  related: string[];
};

export type LocationPage = {
  slug: string;
  name: string;
  state: "SC" | "NC";
  title: string;
  description: string;
  h1: string;
  quickAnswer: string;
  intro: string[];
  neighborhoods: string[];
  sections: ContentSection[];
  faqs: FaqItem[];
};
