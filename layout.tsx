description:
    "The latest Billboard Hot 100 Top 10, with artist details and music links."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <Script
          id="monetag-zone-12380533"
          src="https://nap5k.com/tag.min.js"
          strategy="afterInteractive"
          data-zone="12380533"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
