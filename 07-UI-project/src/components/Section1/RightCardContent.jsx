import React from 'react'

const RightCardContent = (props) => {
  return (
      <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-13 w-13 flex justify-center items-center text-xl font-bold'>{props.id + 1}</h2>
        <div>
            <p className='text-shadow-2xs text-2xl leading-normal mb-18 text-white font-semibold w-[90%]'>{props.intro}</p>
            <div className='flex justify-between'>
                <button style={{ backgroundColor: props.color }} className='text-white font-medium px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                <button style={{ backgroundColor: props.color }} className=' text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
