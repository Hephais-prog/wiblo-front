
import Category from '@/components/Category'
import RedirectButton from '@/components/RedirectButton';
export default function Home() {
  return (
    <div>
      <RedirectButton to='/categories/new' label='Nouvelle Catégorie' color='primary' />
      <br /><br />
      <div className="grid grid-cols-3 gap-5">
        <Category
          name="Nucléaire"
          description='Informations sur le nucléaire (civile et militaire).'
          image='images\nucleaire.jpg'
        />
        <Category
          name="Politique"
          description='Informations sur les mécanisme de la politique'
          image='images\politique.jpg'
        />
        <Category
          name="Sport"
          description='Informations sur le sport de manière générale.'
          image='images\sport.jpg'
        />
      </div>
    </div>

  );
}
