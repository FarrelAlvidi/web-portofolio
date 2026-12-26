import type { Metadata } from "next";
import {
  DM_Mono,
  Pinyon_Script,
  Zalando_Sans,
} from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import SmoothScroll from "@/components/shared/SmoothScroll";
import { site } from "@/data/portfolio";

const pinyon = Pinyon_Script({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-pinyon",
});
const zalando = Zalando_Sans({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-zalando",
});
const dmmono = DM_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-dmmono",
});
// const hatton = Hatton({
//   weight: ["400"],
//   subsets: ["latin"],
//   variable: "--font-hatton",
// });

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description:
    "Portofolio Farrel Alvidi, creative developer di Bogor yang merancang dan membangun produk digital dari Figma hingga ke browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
        <body
          className={`${pinyon.variable} ${dmmono.variable} ${zalando.variable} antialiased`}
        >
          <SmoothScroll>
            <Header />
            <Navbar />
            {children}
          </SmoothScroll>
        </body>
    </html>
  );
}
