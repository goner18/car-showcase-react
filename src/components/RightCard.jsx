import React from 'react';
import RightCradContent from './RightCradContent';

const RightCard = (props) => {
  return (
    <div className='h-full w-2/3 p-4 flex flex-nowrap gap-10 overflow-x-auto'>
      {props.cards.map((element) => (
        <RightCradContent
          id={element.id}
          description={element.description}
          buttonText={element.buttonText}
          img={element.image}
        />
      ))}
    </div>
  );
};

export default RightCard;