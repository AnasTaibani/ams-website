import { Boxes, Image as ImageIcon, Layers, Megaphone, Paintbrush, Presentation, ShoppingBag, Signpost, Store, Users, type LucideIcon } from "lucide-react";

/** One icon per service id (visual accent only). */
export const serviceIcons: Record<string, LucideIcon> = {
  "retail-design": Store,
  "material-fabrication": Layers,
  signages: Signpost,
  "in-store-branding": ShoppingBag,
  fixtures: Boxes,
  "visual-branding": ImageIcon,
  activations: Users,
  exhibitions: Presentation,
  "promotional-units": Megaphone,
  "wall-painting": Paintbrush,
};
