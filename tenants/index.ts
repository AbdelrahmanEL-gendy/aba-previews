import { abaTherapyPartners } from "./aba-therapy-partners";
import { nextLevelAba } from "./next-level-aba";
import type { Tenant } from "./types";

export const tenants: Tenant[] = [nextLevelAba, abaTherapyPartners];

export const getTenant = (slug: string) => tenants.find((t) => t.slug === slug);

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_ASSETS || ""}${p}`;
