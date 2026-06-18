import React from 'react'
import Navbar from '../components/Navbar'
import Center from './Center'
const Page1 = (props) => {
  console.log(props)
  return (
    <div className='h-screen w-full flex flex-col'>
       <Navbar/>
       <Center cards={props.cards}/>
    </div>
  )
}

export default Page1