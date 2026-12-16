import React from 'react'
import LeftContext from './LeftContext'
import RightContext from './RightContext'


const Page1content = (props) => {
  return (
    <div className='pb-16 h-[90vh] pt-6 flex items-center gap-10 px-18'>
      <LeftContext />
      <RightContext users={props.users} />
    </div>
  )
}

export default Page1content
