import { z } from "zod";
import { ContactSubmission } from "../models/ContactSubmission.js";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(5, "Message is required"),
});

export async function submitContact(req, res) {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }

  const { name, email, message } = parsed.data;
  const submission = await ContactSubmission.create({
    name,
    email,
    message,
    meta: {
      source: req.body.source || "web",
      userAgent: req.headers["user-agent"],
    },
  });

  return res.status(201).json({ message: "Received", submissionId: submission._id });
}

export async function listContacts(req, res) {
  const items = await ContactSubmission.find().sort({ createdAt: -1 }).lean();
  return res.json(items);
}

