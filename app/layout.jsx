import "./globals.css";

export const metadata = {
  title: "Ikmal & Shajiha | Undangan Majlis Perkahwinan",
  description: "Jemputan ke majlis perkahwinan Ikmal dan Shajiha."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ms">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Libre+Bodoni:wght@400;600;700&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
