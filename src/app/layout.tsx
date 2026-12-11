import type { Metadata, Viewport } from "next";
import "./globals.css";
import Analytics from "@/components/Analytics";
import { SessionProvider } from "@/state/session";

export const metadata: Metadata = {
  title: "센스픽 – 센스 있는 선물 컨시어지",
  description: "상황만 알려주면 취향에 맞는 선물을 골라드려요.",
  openGraph: {
    title: "센스픽 – 센스 있는 선물 컨시어지",
    description: "상황만 알려주면 취향에 맞는 선물을 골라드려요.",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Analytics />
        <SessionProvider>
          <div className="app-shell">{children}</div>
        </SessionProvider>
      </body>
    </html>
  );
}
