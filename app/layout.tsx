import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vansterior — Spaces with a soul",
  description: "Thoughtful interiors for the way you live. Interior design and turnkey execution in Ahmedabad and Gandhinagar.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
