'use client';

import { AppBar, Toolbar, Button } from '@mui/material';
import Link from 'next/link';

export default function Navbar() {
  return (
    <AppBar position="static" color='primary' enableColorOnDark>
      <Toolbar variant="dense">
        <Button color="inherit" component={Link} href="/" size='large'>
          Wiblo
        </Button>
        <Button color="inherit" component={Link} href="/categories" size='small'>
          Catégories
        </Button>
      </Toolbar>
    </AppBar>
  );
}