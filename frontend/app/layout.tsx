import type { ReactNode } from "react";
import { Golos_Text, Unbounded } from "next/font/google";
import "./style.css";

const body = Golos_Text({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const display = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["500", "700"], variable: "--font-display" });

export const metadata = { title: "Отчёт по расходам" };
export default function Layout({children}: {children: ReactNode}) {
  return <html lang="ru" className={`${body.variable} ${display.variable}`}><body>{children}</body></html>;
}
