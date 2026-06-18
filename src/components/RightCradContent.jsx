import React from 'react'

const RightCradContent = (props) => {
  return (
    <div className='h-full w-80 bg-amber-500 flex relative shrink-0  '>
       <img  className='h-full w-full object-cover'  src={props.img} alt="" />
       <div className='h-full w-full absolute p-10 flex flex-col gap-70'>
          <h1 className='bg-white rounded-full h-10 w-10 flex items-center justify-center '>
            {props.id}
          </h1>
          <div className='h-full w-full flex flex-col justify-between '>
            <p className='text-lg text-gray-400 font-bold'>
              {props.description}
            </p>
            <div className='flex justify-between'>
              <button className='bg-blue-300 px-4 py-2 rounded-full'>
                {props.buttonText}
              </button>
              <button>o</button>
            </div>
          </div>
       </div>
    </div>
  )
}

export default RightCradContent