import { Atkinson_Hyperlegible_Next, DM_Sans, Fraunces, Fredoka, Lexend, Nunito, Outfit, Poppins, Quicksand } from "next/font/google";

export const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--ff-body",
  weight: ["400", "600", "700"],
  display: "swap",
});

const lexend = Lexend({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });
const poppins = Poppins({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });

const nunito = Nunito({ subsets: ["latin"], variable: "--ff-display", weight: ["600", "700", "800"], display: "swap" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--ff-display", weight: ["400", "500", "600", "700"], display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });
const dmsans = DM_Sans({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });

/** Display faces a tenant can pick so the previews don't all share one voice */
export const display = { lexend, poppins, nunito, fredoka, outfit, fraunces, quicksand, dmsans } as const;
