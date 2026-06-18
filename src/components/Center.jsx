import React from 'react'
import LeftCard from './LeftCard'
import RightCard from './rightCard'
const Center = (props) => {
  return (
    <div className='w-full  h-screen m-0 flex'>
        <LeftCard/>
        <RightCard cards={props.cards}/>
    </div>
  )
}

export default Center