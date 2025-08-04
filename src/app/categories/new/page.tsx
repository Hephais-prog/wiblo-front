'use client'

import { useContext, useState } from 'react';
import Form from 'next/form'
import axios from 'axios';
import { TextField, Button } from "@mui/material";
import formDataToJson from "@/utils/utils";
export default function Home() {

  const [categoryName, setCategoryName] = useState(null);
  const [categoryDescription, setCategoryDescription] = useState(null);

  async function handleCreateCategory(formData: FormData){
    console.log(formData)
    try {
      const response = await axios.post('http://localhost:8000/category', formDataToJson(formData));
      setCategoryName(null);
      setCategoryDescription(null);
    } catch (error) {
      console.error('Failed to create workout:', error);
    }
  };

  return (
    <div className='flex flex-col items-center'>
      <h1 className='text-lg'>Création d'une nouvelle catégorie</h1>
      <br />
      <Form action={handleCreateCategory}>
      <div className='w-full mb-3'>
        <TextField id="category-name" name='name' label="Nom" variant="outlined" size='small' className='w-full' />
      </div>
      <div className='w-full mb-3'>
        <TextField id="category-description" name="description" label="Description" variant="outlined" size='small' className='w-full' />
      </div>
      <div className='w-full'>
        <Button variant="outlined" className='w-full' type='submit'> Création </Button>
      </div>
      </Form>
    </div >
  );
}