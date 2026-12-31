// Icons for the Digital Workplace solution components (keys are used in src/content/digital-workplace.ts).

import {
  Building2,
  Cog,
  Headset,
  MessagesSquare,
  MonitorPlay,
  Network,
  ParkingCircle,
  Presentation,
  Radar,
  ShieldCheck,
  Speaker,
  Tv,
  Video,
  type LucideIcon,
} from "lucide-react";

export const componentIcons: Record<string, LucideIcon> = {
  messages: MessagesSquare,
  video: Video,
  headset: Headset,
  signage: MonitorPlay,
  tv: Tv,
  audiovisual: Speaker,
  security: ShieldCheck,
  command: Radar,
  building: Building2,
  smart: Network,
  room: Presentation,
  automation: Cog,
  parking: ParkingCircle,
};
