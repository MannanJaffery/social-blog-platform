import { Geist, Geist_Mono,Roboto,Poppins } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar/navbar";
import Footer from "@/components/Footer/footer";
import { ThemeProvider } from "../Context/themecontext";
import AuthProvider from "@/components/AuthProvider/AuthProvider";
import SessionWrapper from "@/components/SessionProvider/Session";

const poppins = Poppins({ 
  variable: "--font-geist-sans",
  weight: ['200', '300'],
  subsets: ['latin'] 
})


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Social Blog",
  description: "A simple webapp to post blogs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} `}>

        
        
        <ThemeProvider>
     <SessionWrapper>
          <AuthProvider>
            
        <div className="container">
          <Navbar />
          {children}
          <Footer />
        </div>
        
        </AuthProvider>
        </SessionWrapper>
        </ThemeProvider>

      </body>
    </html>
  );
}
