import {Layout} from '../components/Layout'
import {CoursComponent} from '@/components/cours/CoursComponent'

  export default function CoursPage() {



  return (<Layout title="Clementinestla cours couture Villeneuve d'ascq Lille"  metaName = "Tarifs cours" metaDescription="tarifs et explication des differents type d'ateliers disponible chez Clementinestla">
    <div className='flex flex-col my-12 space-y-10'>

  <CoursComponent titles={['Cours particuliers']}>
<div className='flex flex-col w-full md:w-1/2 space-y-2 text-center'>
        <p>- Cours particuliers : en fonction de nos disponibilités respectives</p>
        <p>nous traitons le sujet et réalisons le projet que vous souhaitez</p>
        <p>A partir de 35€ de l'heure</p>
        <p>Pour plus d'informations : <strong>06 98 63 98 83</strong></p>
        </div>
  </CoursComponent>
   </div>
  </Layout>)
}