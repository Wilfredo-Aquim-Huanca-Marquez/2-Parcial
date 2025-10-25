import React from 'react';

interface CardHeaderProps {
  number: number;
  topic: string;
  code: string;
  color: string; 
}

const CardHeader: React.FC<CardHeaderProps> = ({ number, topic, code, color }) => {

  return (
    <div className={`rounded-t-xl p-4 flex justify-between items-center text-white ${color}`}>
      <div className="flex items-center">

        <div className="border-2 border-white rounded-full w-8 h-8 flex justify-center items-center mr-3 font-bold">
          {number}
        </div>
        <h2 className="text-lg font-semibold">
          {topic}
        </h2>
      </div>

      <div className="flex items-center">

        <span className="font-bold mr-3">{code}</span>
        <svg className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zM256 440c-101.6 0-184-82.4-184-184S154.4 72 256 72s184 82.4 184 184-82.4 184-184 184zm-38.3-259.9l-117.8 72 117.8 72 72-117.8z"/>
        </svg>
      </div>
    </div>
  );
};

export default CardHeader;