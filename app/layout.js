// layout.js - SERVER COMPONENT
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body>
        {/* Main content – responsive padding */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-[50]">
          {children}
        </main>
    

      </body>
    </html>
  );
}
