import "./globals.css";

export const metadata = {
  title: "Contact Center Workspace",
  description: "Agent desktop for Contoso Insurance customer support",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
