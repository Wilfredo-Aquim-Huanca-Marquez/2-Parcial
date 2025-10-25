
import CardHeader from '../app/moleculas/CardHeader';
import CardBody from '../app/moleculas/CardBody';

export default function Home() {
  return (
    <div className="p-10 space-y-4"> 
      <CardHeader 
        number={1} 
        topic="Agenda/Topic" 
        code="SAAS-0000" 
        color="bg-red-500" 
      />
      <CardBody 
        description="Description of what is done here" 
        date="3/8/2020" 
      />
    </div>
  );
}