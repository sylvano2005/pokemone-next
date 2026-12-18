import "./globals.css";
import "./App.css";
import Navbar from "./components/Navbar";

export const metadata = { title: "Pokédex" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
