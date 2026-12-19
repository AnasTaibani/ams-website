import CogIcon from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Company details",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "contact", title: "Contact", default: true },
    { name: "home", title: "Home page" },
  ],
  fields: [
    defineField({ name: "companyName", title: "Company name", type: "string", group: "contact", validation: (r) => r.required() }),
    defineField({ name: "shortName", title: "Short name", type: "string", group: "contact", initialValue: "AMS" }),
    defineField({ name: "phone", title: "Phone number", description: "As it should appear, e.g. +91 98202 32429", type: "string", group: "contact", validation: (r) => r.required() }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp number",
      description: "Digits only, with country code and no + or spaces, e.g. 919820232429",
      type: "string",
      group: "contact",
      validation: (r) => r.required().regex(/^\d{10,15}$/, { name: "digits" }),
    }),
    defineField({ name: "email", title: "Email", type: "string", group: "contact", validation: (r) => r.required().email() }),
    defineField({ name: "city", title: "City / location", type: "string", group: "contact", initialValue: "Mumbai, Maharashtra" }),
    defineField({ name: "tagline", title: "Footer tagline", type: "text", rows: 2, group: "contact" }),
    defineField({
      name: "stats",
      title: "Numbers on the home page",
      description: "Shown as large counters. Keep to 4.",
      type: "array",
      group: "home",
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "value", title: "Number", type: "number", validation: (r) => r.required().min(0) }),
            defineField({ name: "suffix", title: "After the number", description: 'e.g. "M+" or " days" (start with a space for a gap)', type: "string" }),
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { v: "value", s: "suffix", l: "label" }, prepare: ({ v, s, l }) => ({ title: `${v ?? ""}${s ?? ""}`, subtitle: l }) },
        }),
      ],
    }),
    defineField({
      name: "featured",
      title: "3D gallery photos",
      description: "The rotating gallery on the Home and Our Work pages. Pick 8–16 photos and drag to set the order.",
      type: "array",
      group: "home",
      validation: (r) => r.min(3).max(16).unique(),
      of: [defineArrayMember({ type: "reference", to: [{ type: "photo" }] })],
    }),
  ],
  preview: { prepare: () => ({ title: "Company details" }) },
});
