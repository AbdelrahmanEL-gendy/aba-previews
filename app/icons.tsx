import { Award, CalendarCheck, Clock, HeartHandshake, Home, MapPin, School, ShieldCheck, Sparkles, Trees, Users, Video } from "lucide-react";
import type { IconName } from "@/tenants/types";

const map = {
  calendar: CalendarCheck,
  clock: Clock,
  heart: HeartHandshake,
  pin: MapPin,
  users: Users,
  home: Home,
  school: School,
  trees: Trees,
  video: Video,
  sparkles: Sparkles,
  shield: ShieldCheck,
  award: Award,
} satisfies Record<IconName, unknown>;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C aria-hidden className={className} strokeWidth={2} />;
}
