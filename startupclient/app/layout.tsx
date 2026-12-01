import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "./Components/NavBar/page";
import Footer from "./Components/Footer/page";
import MouseEffect from "./Components/MouseEffect";

export const metadata: Metadata = {
  title: "Eagle Infotech - Innovation & Technology Solutions",
  description:
    "Empowering organizations through cutting-edge innovation, intelligent automation, and future-ready digital ecosystems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,500;0,600;1,600&family=Inter:wght@400;500;600&family=Jersey+10&display=swap"
        />
      </head>
      <body className="bg-[#181824] text-[#8e8da0] antialiased min-h-screen flex flex-col">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#26253b",
              color: "#ffffff",
              borderRadius: "12px",
              border: "1px solid rgba(247, 247, 255, 0.08)",
            },
          }}
        />
        <MouseEffect />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
