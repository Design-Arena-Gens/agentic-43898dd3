import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spengergasse Abteilungsempfehlung",
  description:
    "Empfehlung der passenden Abteilung an der HTL Spengergasse für vielseitig interessierte Schüler*innen."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
