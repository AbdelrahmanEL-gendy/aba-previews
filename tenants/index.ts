import { abaTherapyPartners } from "./aba-therapy-partners";
import { beyondAba } from "./beyond-aba";
import { brightsideAba } from "./brightside-aba";
import { compassAba } from "./compass-aba";
import { epicenterAba } from "./epicenter-aba";
import { nextLevelAba } from "./next-level-aba";
import type { Tenant } from "./types";

export const tenants: Tenant[] = [nextLevelAba, abaTherapyPartners, beyondAba, epicenterAba, brightsideAba, compassAba];

export const getTenant = (slug: string) => tenants.find((t) => t.slug === slug);

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_ASSETS || ""}${p}`;
