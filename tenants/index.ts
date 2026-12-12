import { abaTherapyPartners } from "./aba-therapy-partners";
import { beyondAba } from "./beyond-aba";
import { brightsideAba } from "./brightside-aba";
import { compassAba } from "./compass-aba";
import { epicenterAba } from "./epicenter-aba";
import { nextLevelAba } from "./next-level-aba";
import { rightwayAba } from "./rightway-aba";
import { bestBudsAba } from "./best-buds-aba";
import { evergreenAba } from "./evergreen-aba";
import { monarkAba } from "./monark-aba";
import { amazeAba } from "./amaze-aba";
import { magnetAba } from "./magnet-aba";
import { archesAba } from "./arches-aba";
import { aheadAba } from "./ahead-aba";
import { edenpathAba } from "./edenpath-aba";
import { abaPath } from "./aba-path";
import { admireAba } from "./admire-aba";
import { connectAba } from "./connect-aba";
import { avenuesAba } from "./avenues-aba";
import { sunshineAba } from "./sunshine-aba";
import type { Tenant } from "./types";

export const tenants: Tenant[] = [nextLevelAba, abaTherapyPartners, beyondAba, epicenterAba, brightsideAba, compassAba, rightwayAba, bestBudsAba, evergreenAba, monarkAba, amazeAba, magnetAba, archesAba, aheadAba, edenpathAba, abaPath, admireAba, connectAba, avenuesAba, sunshineAba];

export const getTenant = (slug: string) => tenants.find((t) => t.slug === slug);

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_ASSETS || ""}${p}`;
