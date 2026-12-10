import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Teras Advertising — Katalog Layanan Periklanan UMKM",
  description:
    "Solusi periklanan, promosi digital, dan media kampanye terukur untuk pertumbuhan UMKM.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${jakarta.className} bg-[#FFFDF9] text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}