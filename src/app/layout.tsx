// import ScrollToTopButton from "@/components/ui/ScrollToTopButton/ScrollToTopButton";
import { NextUiProvider } from "@/lib/providers/NextUIProvider";
import ReduxProvider from "@/redux/ReduxProvider";
// import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import FacebookPixel from "@/FacebookPixel";
import GoogleTranslateLoader from "@/components/shared/GoogleTranslate/Translate";

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// export const metadata: Metadata = {
//   title: "HTC TECHNIEK",
//   description:
//     "Efinancial is a full-service accounting and tax preparation firm specializing in small business accounting, tax preparation, and bookkeeping services.",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4743849065459298"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${inter.variable} antialiased !bg-white`}
      >
        <NextUiProvider>
          <ReduxProvider>
            <>
              <div className="min-h-screen grid grid-rows-[auto_1fr_auto] max-w-[100vw] overflow-hidden">
                <FacebookPixel />
                   <GoogleTranslateLoader />
                {children}
              </div>
              {/* <ScrollToTopButton /> */}
              <Toaster  richColors position="top-right" />
            </>
          </ReduxProvider>
        </NextUiProvider>
      </body>
    </html>
  );
}
