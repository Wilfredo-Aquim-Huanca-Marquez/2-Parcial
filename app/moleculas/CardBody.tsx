import React from 'react';

interface CardBodyProps {
  description: string;
  date: string;
}

const CardBody: React.FC<CardBodyProps> = ({ description, date }) => {
  return (
    <div className="bg-white rounded-b-xl p-4 shadow-md">
      <p className="text-gray-800 mb-4 text-base">
        {description}
      </p>

      <hr className="mb-2 border-gray-200" />
      
      <div className="flex justify-between text-sm">
        <p className="text-gray-500">
          Last Updated
        </p>
        <p className="text-gray-500 font-medium">
          {date}
        </p>
      </div>
    </div>
  );
};

export default CardBody;