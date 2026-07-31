import "./globals.css";
import MarketTicker from "@/components/MarketTicker";
import AmbientBackground from "@/components/AmbientBackground";
import ReadingProgressBar from "@/components/ReadingProgressBar";

export const metadata = {
  title: "PulseNews — Modern News Dashboard",
  description: "Stay informed with real-time news, tech trends, and world events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950 min-h-screen flex flex-col relative">
        <ReadingProgressBar />
        <AmbientBackground />
        <MarketTicker />
        <main className="flex-1 relative z-10">{children}</main>
      </body>
    </html>
  );
}