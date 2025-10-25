import React from 'react';
import Card from './organismos/Card';

function App() {
  return (
    <div className="p-10 flex justify-center">
      <Card 
        color="bg-red-500" 
        number={1} 
        topic="Agenda/Topic" 
        code="SAAS-0000" 
        description="Description of what is done here" 
        date="3/8/2020" 
      />
    </div>
  );
}

export default App;