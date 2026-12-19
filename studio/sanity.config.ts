import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { publishWebsite } from "./publishTool";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const FIXED = new Set(["siteSettings", "category"]); // can't be created or deleted from the Studio

export default defineConfig({
  name: "ams",
  title: "AMS Website",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [structureTool({ structure }), publishWebsite(), ...(process.env.NODE_ENV === "development" ? [visionTool()] : [])],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !FIXED.has(schemaType)),
  },
  document: {
    newDocumentOptions: (prev) => prev.filter((item) => !FIXED.has(item.templateId)),
    actions: (prev, { schemaType }) =>
      FIXED.has(schemaType) ? prev.filter(({ action }) => action && !["delete", "duplicate", "unpublish"].includes(action)) : prev,
  },
});
