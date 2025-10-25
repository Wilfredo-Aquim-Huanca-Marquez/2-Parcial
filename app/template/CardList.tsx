
import React from 'react';
import Card from '../organismos/Card'; 

interface CardData {
  color: string;
  number: number;
  topic: string;
  code: string;
  description: string;
  date: string;
}

const CardList: React.FC = () => {

  const cards: CardData[] = [
    { 
      color: 'bg-red-500', 
      number: 1, 
      topic: 'Agenda/Topic', 
      code: 'SAAS-0000', 
      description: 'Description of what is done here', 
      date: '3/8/2020' 
    },
    { 
      color: 'bg-purple-500', 
      number: 1, 
      topic: 'Agenda/Topic', 
      code: 'SAAS-0000', 
      description: 'Description of what is done here', 
      date: '3/8/2020' 
    },
    { 
      color: 'bg-gray-400',
      number: 1, 
      topic: 'Agenda/Topic', 
      code: 'SAAS-0000', 
      description: 'Description of what is done here', 
      date: '3/8/2020' 
    },
  ];

  return (

    <div className="flex gap-4 justify-center p-6 flex-wrap">
      {cards.map((cardData, index) => (
        <Card 
          key={index} 
          {...cardData} 
        />
      ))}
    </div>
  );
};

export default CardList;