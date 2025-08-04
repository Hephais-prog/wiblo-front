import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CategoryCardInterface from '@/interfaces/category';

export default function Category({ name, description, image } : CategoryCardInterface) {
  console.log(name);
  return (
    <Card sx={{ maxWidth: 400 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          className='max-h-50'
          image={image}
          alt="category picture"
        />
        <CardContent>
         <h1>
            {name}
          </h1>
          <div className='text-xs text-justify'>
            {description}
          </div>
        </CardContent>
      </CardActionArea>
    </Card>
    );
}