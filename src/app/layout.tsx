import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ZTA — Zero to Alpha", description: "A life simulation about building a life on your own terms." };
export const viewport: Viewport = { themeColor: "#090b10", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
