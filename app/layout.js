import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";

const inter = Inter({ subsets: ["latin"]});
export const metadata = {
  title: "FinGenie",
  description: "AI Finance Assistant",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={`${inter.className}`}>
        {/*header*/}
        <Header />
        
        {/*main*/}

        <main className="min-h-screen">{children}</main>
        <Toaster richColors/>
        
        {/*footer*/}
        <footer className="bg-blue-500 py-12">
          <div className="container mx-auto px-4 text-center text-sm text-white">
            &copy; {new Date().getFullYear()} FinGenie. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
    </ClerkProvider>
  );
}
