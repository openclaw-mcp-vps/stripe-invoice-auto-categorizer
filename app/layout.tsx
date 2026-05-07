import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Invoice Auto-Categorizer | Auto-categorize Stripe invoices for accounting",
  description: "ML-powered tool that categorizes Stripe transactions into accounting categories with QuickBooks sync. Built for SaaS founders and e-commerce businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="beb433b4-6315-4162-9e45-071fc5dfc4de"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
