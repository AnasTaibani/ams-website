import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";
import CaseIcon from "@sanity/icons/Case";
import CommentIcon from "@sanity/icons/Comment";
import HelpCircleIcon from "@sanity/icons/HelpCircle";
import ImageIcon from "@sanity/icons/Image";
import ImagesIcon from "@sanity/icons/Images";
import UsersIcon from "@sanity/icons/Users";
import { defineArrayMember, defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  icon: CaseIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "service" }),
    defineField({ name: "title", title: "Service name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Link name", description: "Used in the page address. Click Generate.", type: "slug", options: { source: "title", maxLength: 60 }, validation: (r) => r.required() }),
    defineField({ name: "line", title: "One-line summary", type: "string", validation: (r) => r.required().max(90) }),
    defineField({ name: "body", title: "Description", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "points", title: "Bullet points", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({
      name: "subs",
      title: "Sub-services",
      description: "Shown under this service. Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "subService",
          fields: [
            defineField({ name: "title", title: "Name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "body", title: "Description (optional)", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        }),
      ],
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [defineField({ name: "alt", title: "Describe the photo", description: "For Google and screen readers", type: "string", validation: (r) => r.required() })],
    }),
  ],
  preview: { select: { title: "title", subtitle: "line", media: "photo" } },
});

export const category = defineType({
  name: "category",
  title: "Portfolio category",
  type: "document",
  icon: ImagesIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "category" }),
    defineField({ name: "title", title: "Category name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Key", description: "Fixed. Don't change.", type: "slug", options: { source: "title" }, readOnly: ({ document }) => Boolean(document?._createdAt), validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Intro text", type: "text", rows: 3 }),
    defineField({
      name: "leadPhoto",
      title: "Lead photo",
      description: "The large photo at the top of this category",
      type: "reference",
      to: [{ type: "photo" }],
      options: { filter: ({ document }) => ({ filter: "category._ref == $id", params: { id: String(document._id).replace(/^drafts\./, "") } }) },
    }),
  ],
  preview: { select: { title: "title", subtitle: "intro", media: "leadPhoto.image" } },
});

export const photo = defineType({
  name: "photo",
  title: "Portfolio photo",
  type: "document",
  icon: ImageIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "photo" }),
    defineField({ name: "image", title: "Photo", description: "JPG or PNG, ideally 1600px wide or more", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "category" }], validation: (r) => r.required() }),
    defineField({ name: "tag", title: "Type of work", description: 'Optional, e.g. "Signages" or "Exhibitions". Shown as a small label.', type: "string" }),
    defineField({ name: "caption", title: "Caption", description: "Optional. Only write what's true for this project; if empty, the type of work is shown.", type: "string" }),
  ],
  preview: {
    select: { caption: "caption", cat: "category.title", media: "image" },
    prepare: ({ caption, cat, media }) => ({ title: caption || cat || "Photo", subtitle: caption ? cat : undefined, media }),
  },
});

export const client = defineType({
  name: "client",
  title: "Client logo",
  type: "document",
  icon: UsersIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "client" }),
    defineField({ name: "name", title: "Client name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "logo", title: "Logo", description: "PNG with a transparent or white background works best", type: "image", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "name", media: "logo" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  icon: CommentIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "testimonial" }),
    defineField({ name: "quote", title: "What they said", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Person's name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role / designation", type: "string" }),
    defineField({ name: "company", title: "Company", type: "string" }),
    defineField({ name: "highlights", title: "Phrases to highlight", description: "Optional. Copy exact phrases from the quote to show them in colour. The wording itself never changes.", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "client", title: "Company logo", description: "Optional. Pick the company from Client logos to show its logo on the card.", type: "reference", to: [{ type: "client" }] }),
  ],
  preview: { select: { title: "name", subtitle: "company", quote: "quote" }, prepare: ({ title, subtitle, quote }) => ({ title, subtitle: subtitle || (quote ? String(quote).slice(0, 60) + "…" : "") }) },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  icon: HelpCircleIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "faq" }),
    defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", title: "Answer", type: "text", rows: 4, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});
