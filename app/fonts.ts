import { Atkinson_Hyperlegible_Next, Lexend, Poppins } from "next/font/google";

export const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--ff-body",
  weight: ["400", "600", "700"],
  display: "swap",
});

const lexend = Lexend({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });
const poppins = Poppins({ subsets: ["latin"], variable: "--ff-display", weight: ["500", "600", "700"], display: "swap" });

export const display = { lexend, poppins } as const;
