import React from 'react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/*
          Properti 'children' akan menampung konten dari halaman Anda
          (misalnya, TablePage).
        */}
        {children}
      </body>
    </html>
  );
}
