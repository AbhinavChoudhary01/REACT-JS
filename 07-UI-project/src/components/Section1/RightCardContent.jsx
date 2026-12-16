import React from 'react'

const RightCardContent = () => {
  return (
      <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full h-13 w-13 flex justify-center items-center text-xl font-bold'>1</h2>
        <div>
            <p className='text-2xl leading-normal mb-18 text-white font-semibold'>Prime customers, that have access to banking credit and are satisfied with the current product</p>
            <div className='flex justify-between'>
                <button className='bg-blue-500 text-white font-medium px-8 py-2 rounded-full text-lg'>Satisfied</button>
                <button className='bg-blue-500 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
