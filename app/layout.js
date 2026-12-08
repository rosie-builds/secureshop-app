import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import ServiceWorkerRegister from "../components/ServiceWorkerRegister";
import { StoreProvider } from "../components/store";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "SecureShop — Smart Security, Smarter Home",
  description:
    "SecureShop: smart security cameras for indoor, outdoor and PTZ coverage. Shop cameras with fast delivery and easy setup.",
  manifest: "/manifest.webmanifest",
  applicationName: "SecureShop",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "SecureShop" },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#0b3d2a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <StoreProvider>{children}</StoreProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
