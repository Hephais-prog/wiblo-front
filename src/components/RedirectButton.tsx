'use client'; // Required for client-side interactivity

import { useRouter } from 'next/navigation';
import { Button } from '@mui/material'; // Or any button component
import RedirectButtonInterface from '@/interfaces/redirectButton';

export default function RedirectButton({ to, color = 'primary', label = 'Go' } : RedirectButtonInterface) {
  const router = useRouter();

  const handleClick = () => {
    router.push(to);
  };

  return (
  <Button 
  type='button'
  onClick={handleClick}
  variant='outlined'
  color={color}>
    {label}
    </Button>);
};
