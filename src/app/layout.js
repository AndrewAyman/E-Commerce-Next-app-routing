import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "MyShop",
  description: "Browse products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
