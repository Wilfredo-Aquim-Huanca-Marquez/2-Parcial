import React from 'react';
import CardHeader from '../moleculas/CardHeader';
import CardBody from '../moleculas/CardBody';

interface CardProps {
  color: string; 
  number: number;  
  topic: string; 
  code: string; 
  description: string; 
  date: string; 
}

const Card: React.FC<CardProps> = ({ 
  color, 
  number, 
  topic, 
  code, 
  description, 
  date 
}) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-lg w-96">
      
      <CardHeader 
        number={number} 
        topic={topic} 
        code={code} 
        color={color} 
      />
      <CardBody 
        description={description} 
        date={date} 
      />
    </div>
  );
};

export default Card;