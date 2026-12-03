import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Find a study room",
  description: "Find the smallest available library room for your group.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
