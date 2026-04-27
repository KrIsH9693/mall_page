import "./globals.css";

export const metadata = {
  title: "Luxury Mall Deck",
  description: "Interactive AI Powered Sales Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}