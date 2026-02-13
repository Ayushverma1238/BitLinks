import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const poppins = {
  src: "./fonts/Poppins-ExtraBlod.tff",
  variable: "..font-poppins",
  weight: "100 900",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`bg-purple-50 ${poppins.className}`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
