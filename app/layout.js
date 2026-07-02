import "./globals.css";

export const metadata = {
  title: "AI Marketing LABZ | Smarter Digital Growth",
  description: "AI-powered marketing strategies, creative campaigns and digital solutions for ambitious UAE brands.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
