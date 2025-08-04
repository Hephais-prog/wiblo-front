'use client';
import Navbar from '@/components/Navbar';
import { createTheme } from '@mui/material/styles';
import { ThemeProvider }from "@mui/material";

import { ReactNode } from 'react';
import './globals.css';


const theme = createTheme({
  palette: {
    primary: {
      light: '#000000ff',
      main: '#000000ff',
      dark: '#000000ff',
      contrastText: '#ffffffff',
    },
    secondary: {
      light: '#eb0707ff',
      main: '#5f5e5eff',
      dark: '#5f5e5eff',
      contrastText: '#ffffffff',
    },
  },
});


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ThemeProvider theme={theme}>
        <Navbar />
        <main style={{ padding: '2rem' }}>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}