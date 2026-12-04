import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@neup/components/ui/toast"

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? '';

export const metadata: Metadata = {
  title: 'Neup.Mail',
  description: 'A modern email client application.',
  icons: {
    icon: `${basePath}/logo.png`,
    shortcut: `${basePath}/logo.png`,
    apple: `${basePath}/logo.png`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`${basePath}/logo.png`} type="image/png" />
        <link rel="shortcut icon" href={`${basePath}/logo.png`} type="image/png" />
        <link rel="apple-touch-icon" href={`${basePath}/logo.png`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased overflow-hidden">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
