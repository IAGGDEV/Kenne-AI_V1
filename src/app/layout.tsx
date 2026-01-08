import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GlobalProvider } from "@/context/GlobalContext";
import Sidebar from "@/components/layout/Sidebar";
import PlayerBar from "@/components/layout/PlayerBar";
import SongDetailsSidebar from "@/components/layout/SongDetailsSidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kenne AI | Future of Music",
  description: "Granular AI Music Generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a0a0a] text-white overflow-hidden`}>
        <GlobalProvider>
          <div className="flex h-screen w-screen overflow-hidden">
            {/* Left Sidebar (Fixed width) */}
            <Sidebar />

            {/* Main Content Area (Flexible width, offset by navigations) */}
            <main className="flex-1 ml-[240px] xl:mr-[300px] h-screen overflow-y-auto relative">
              {children}
            </main>

            {/* Right Sidebar (Fixed width, only on large screens) */}
            <SongDetailsSidebar />
          </div>

          {/* Persistent Player */}
          <PlayerBar />
        </GlobalProvider>
      </body>
    </html>
  );
}
