import mongoose from "mongoose";

const ctaSchema = new mongoose.Schema(
  {
    heading: String,
    body: String,
    primaryText: String,
    primaryHref: String,
    secondaryText: String,
    secondaryHref: String,
  },
  { _id: false }
);

const featureSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    icon: String, // icon name or local asset path
    highlight: String,
  },
  { _id: false }
);

const timelineItemSchema = new mongoose.Schema(
  {
    period: String,
    title: String,
    description: String,
  },
  { _id: false }
);

const cardSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    tag: String,
    metric: String,
    liveUrl: String,
    tools: [String],
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    degree: String,
    institution: String,
    period: String,
    location: String,
    score: String,
  },
  { _id: false }
);

const certificateSchema = new mongoose.Schema(
  {
    title: String,
    issuer: String,
  },
  { _id: false }
);

const heroSchema = new mongoose.Schema(
  {
    eyebrow: String,
    title: String,
    subtitle: String,
    primaryCta: {
      text: String,
      href: String,
    },
    secondaryCta: {
      text: String,
      href: String,
    },
    backgroundGradient: [String],
  },
  { _id: false }
);

const pageContentSchema = new mongoose.Schema(
  {
    hero: heroSchema,
    contactInfo: {
      email: String,
      phone: String,
      linkedin: String,
      github: String,
    },
    about: {
      heading: String,
      body: String,
      bullets: [String],
    },
    skills: [
      {
        category: String,
        items: [String],
      },
    ],
    features: [featureSchema],
    highlights: [cardSchema],
    timeline: [timelineItemSchema],
    education: [educationSchema],
    certificates: [certificateSchema],
    achievements: [
      {
        title: String,
        description: String,
      },
    ],
    cta: ctaSchema,
    secondaryCta: ctaSchema,
    gallery: [
      {
        title: String,
        description: String,
        image: String,
      },
    ],
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
    meta: {
      updatedBy: String,
    },
  },
  { timestamps: true }
);

export const PageContent = mongoose.model("PageContent", pageContentSchema);

