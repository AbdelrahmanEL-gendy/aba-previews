import type { SkinName } from "@/tenants/skins";
import type { Tenant } from "@/tenants/types";
import { PaediaPage } from "./paedia";
import { NestlingPage } from "./nestling";
import { BloomtalkPage } from "./bloomtalk";
import { HealyraPage } from "./healyra";
import { PsychologistPage } from "./psychologist";
import { AtlasPage } from "./atlas";
import { ActionPage } from "./action";
import { BlueberryPage } from "./blueberry";

export const SKINS: Record<SkinName, (p: { t: Tenant }) => React.ReactNode> = {
  paedia: PaediaPage,
  nestling: NestlingPage,
  bloomtalk: BloomtalkPage,
  healyra: HealyraPage,
  psychologist: PsychologistPage,
  atlas: AtlasPage,
  action: ActionPage,
  blueberry: BlueberryPage,
};
