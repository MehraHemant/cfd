import { fontVariables } from './fonts';

// Root layout shared by the website and the Sanity Studio (/studio).
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
