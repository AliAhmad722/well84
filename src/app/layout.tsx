import "./globals.css";

export const metadata = {
  title: "Ali Ahmad — Fashion Store",
  description: "Modern fashion storefront – inspired design",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
