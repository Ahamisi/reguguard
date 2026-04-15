import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReguGuard Dashboard",
  description: "AI compliance copilot for Nigerian founders"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
