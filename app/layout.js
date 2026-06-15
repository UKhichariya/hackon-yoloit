import './globals.css';

export const metadata = {
  title: '3-Second Cart',
  description: 'Amazon Now: type one messy phrase, get a ready-to-checkout cart.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
