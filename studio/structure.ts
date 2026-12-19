import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import CaseIcon from "@sanity/icons/Case";
import CogIcon from "@sanity/icons/Cog";
import CommentIcon from "@sanity/icons/Comment";
import FolderIcon from "@sanity/icons/Folder";
import HelpCircleIcon from "@sanity/icons/HelpCircle";
import ImagesIcon from "@sanity/icons/Images";
import ThListIcon from "@sanity/icons/ThList";
import UsersIcon from "@sanity/icons/Users";
import type { StructureResolver } from "sanity/structure";
import { CATEGORIES } from "./categories";

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Website content")
    .items([
      S.listItem().title("Company details").icon(CogIcon).child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Company details")),
      S.divider(),
      S.listItem()
        .title("Portfolio")
        .icon(ImagesIcon)
        .child(
          S.list()
            .title("Portfolio")
            .items([
              ...CATEGORIES.map((c) =>
                orderableDocumentListDeskItem({
                  type: "photo",
                  id: `photos-${c.key}`,
                  title: c.title,
                  icon: FolderIcon,
                  filter: "category._ref == $cat",
                  params: { cat: `category-${c.key}` },
                  S,
                  context,
                }),
              ),
              S.divider(),
              orderableDocumentListDeskItem({ type: "category", id: "categories", title: "Category names, intros & order", icon: ThListIcon, createIntent: false, S, context }),
              S.documentTypeListItem("photo").title("All photos"),
            ]),
        ),
      orderableDocumentListDeskItem({ type: "service", title: "Services", icon: CaseIcon, S, context }),
      orderableDocumentListDeskItem({ type: "client", title: "Client logos", icon: UsersIcon, S, context }),
      orderableDocumentListDeskItem({ type: "testimonial", title: "Testimonials", icon: CommentIcon, S, context }),
      orderableDocumentListDeskItem({ type: "faq", title: "FAQs", icon: HelpCircleIcon, S, context }),
    ]);
