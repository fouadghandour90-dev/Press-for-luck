import "./globals.css";

export const metadata = {
  title: "Press For Luck",
  description: "Activate 15 minutes of luck.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
