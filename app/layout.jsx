import "./globals.css";

export const metadata = {
  title: "Multiclient Landing Template",
  description: "Reusable Next.js landing pages driven by client config files."
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
