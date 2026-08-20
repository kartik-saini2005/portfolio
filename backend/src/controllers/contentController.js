import { z } from "zod";
import { PageContent } from "../models/PageContent.js";

const contentSchema = z.object({
  hero: z
    .object({
      eyebrow: z.string().optional(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      primaryCta: z
        .object({ text: z.string().optional(), href: z.string().optional() })
        .optional(),
      secondaryCta: z
        .object({ text: z.string().optional(), href: z.string().optional() })
        .optional(),
      backgroundGradient: z.array(z.string()).optional(),
    })
    .optional(),
  contactInfo: z
    .object({
      email: z.string().optional(),
      phone: z.string().optional(),
      linkedin: z.string().optional(),
      github: z.string().optional(),
    })
    .optional(),
  about: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      bullets: z.array(z.string()).optional(),
    })
    .optional(),
  skills: z
    .array(
      z.object({
        category: z.string().optional(),
        items: z.array(z.string()).optional(),
      })
    )
    .optional(),
  features: z
    .array(
      z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        highlight: z.string().optional(),
      })
    )
    .optional(),
  highlights: z
    .array(
      z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        tag: z.string().optional(),
        metric: z.string().optional(),
        liveUrl: z.string().optional(),
        tools: z.array(z.string()).optional(),
      })
    )
    .optional(),
  timeline: z
    .array(
      z.object({
        period: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .optional(),
  education: z
    .array(
      z.object({
        degree: z.string().optional(),
        institution: z.string().optional(),
        period: z.string().optional(),
        location: z.string().optional(),
        score: z.string().optional(),
      })
    )
    .optional(),
  certificates: z
    .array(
      z.object({
        title: z.string().optional(),
        issuer: z.string().optional(),
      })
    )
    .optional(),
  achievements: z
    .array(
      z.object({
        title: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .optional(),
  cta: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      primaryText: z.string().optional(),
      primaryHref: z.string().optional(),
      secondaryText: z.string().optional(),
      secondaryHref: z.string().optional(),
    })
    .optional(),
  secondaryCta: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      primaryText: z.string().optional(),
      primaryHref: z.string().optional(),
      secondaryText: z.string().optional(),
      secondaryHref: z.string().optional(),
    })
    .optional(),
  gallery: z
    .array(
      z.object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: z.string().optional(),
      })
    )
    .optional(),
  faqs: z
    .array(
      z.object({
        question: z.string().optional(),
        answer: z.string().optional(),
      })
    )
    .optional(),
  meta: z
    .object({
      updatedBy: z.string().optional(),
    })
    .optional(),
});

export async function getContent(req, res) {
  try {
    const doc = await PageContent.findOne().lean();
    if (!doc) {
      return res.json({ message: "No content yet. Seed or create content." });
    }
    return res.json(doc);
  } catch (err) {
    console.error("GET /api/content error:", err);
    return res.status(500).json({
      message: "Failed to load content",
      error: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
  }
}

export async function upsertContent(req, res) {
  const parseResult = contentSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ errors: parseResult.error.flatten() });
  }

  const payload = parseResult.data;
  const updated = await PageContent.findOneAndUpdate(
    {},
    payload,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return res.json(updated);
}

