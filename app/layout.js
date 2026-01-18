import "./globals.css";
import Footer from "./home-components/Footer";
import Navbar from "./home-components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Navbar />
        
        {children}
        <Footer />
      </body>
    </html>
  );
}
