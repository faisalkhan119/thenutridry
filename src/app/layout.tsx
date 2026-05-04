import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The NutriDry | Premium Dehydrated Foods",
  description: "Experience the pure essence of nature with our premium dehydrated fruits and vegetables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="glass-panel" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1rem', borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: 0 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: 'var(--primary)', letterSpacing: '1px' }}>The NutriDry</h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Shop Now</button>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Login</button>
            </div>
          </div>
        </nav>
        <main style={{ paddingTop: '80px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
