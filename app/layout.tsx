import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JWT Authentication API",
  description: "JWT-based authentication with Next.js and MongoDB",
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
