import React from 'react'
import LeftContext from './LeftContext'
import RightContext from './RightContext'


function Page1content(props) {
  return (
    <div className='py-10 h-[90vh] flex items-center gap-10 px-18'>
      <LeftContext />
      <RightContext users={props.users} />
    </div>
  )
}

export default Page1content
