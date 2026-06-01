import type { Metadata } from "next";
import { Geist, Geist_Mono, Major_Mono_Display } from "next/font/google";
import "./tokens.css"; // adjust path: in a real app this is "./globals.css"
import { DitherBg } from "./components/dither-bg";
import { StarField } from "./components/star-field";
import { Nav } from "./components/nav";

/*
 * Drop-in App Router shell. Rename to `app/layout.tsx`, move tokens.css to
 * `app/globals.css`, and fix the imports.
 *
 * The routing pattern: this ONE layout owns the fixed background layers
 * (DitherBg z-0, StarField z-0) + Nav (z-20). Every page renders into
 * `{children}` and only needs `relative z-10` to sit above the background —
 * see page-shell.tsx for the per-page wrapper.
 */

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const majorMono = Major_Mono_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Service",
  description: "...",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${majorMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        <DitherBg />
        <StarField />
        <Nav
          brand="SGO"
          links={[
            { href: "/runs", label: "runs" },
            { href: "/keys", label: "keys" },
          ]}
          // action={<YourSignInButton />}
        />
        {children}
      </body>
    </html>
  );
}
