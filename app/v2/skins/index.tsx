import type { SkinName } from "@/tenants/skins";
import type { Tenant } from "@/tenants/types";
import { PaediaPageV2 } from "./paedia";
import { NestlingPageV2 } from "./nestling";
import { BloomtalkPageV2 } from "./bloomtalk";
import { HealyraPageV2 } from "./healyra";
import { PsychologistPageV2 } from "./psychologist";
import { AtlasPageV2 } from "./atlas";
import { ActionPageV2 } from "./action";
import { BlueberryPageV2 } from "./blueberry";

export const SKINS_V2: Record<SkinName, (p: { t: Tenant }) => React.ReactNode> = {
  paedia: PaediaPageV2,
  nestling: NestlingPageV2,
  bloomtalk: BloomtalkPageV2,
  healyra: HealyraPageV2,
  psychologist: PsychologistPageV2,
  atlas: AtlasPageV2,
  action: ActionPageV2,
  blueberry: BlueberryPageV2,
};
