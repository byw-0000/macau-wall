import "./globals.css";

export const metadata = {
  title: "Macau Wall Archive",
  description: "Digital Archive",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}