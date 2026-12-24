import { Megaphone, Paintbrush, Presentation, Store, type LucideIcon } from "lucide-react";

/** One icon per main service id (visual accent only). */
export const serviceIcons: Record<string, LucideIcon> = {
  "retail-branding": Store,
  "ooh-advertising": Megaphone,
  "activation-events-exhibitions": Presentation,
  "rural-marketing": Paintbrush,
};
export const iconFor = (id: string): LucideIcon => serviceIcons[id] ?? Store;
