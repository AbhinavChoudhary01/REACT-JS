import React from 'react'
import Rightcard from './Rightcard'

const RightContext = (props) => {
  console.log(props);
  return (
    <div className='h-full overflow-x-auto rounded-4xl flex flex-nowrap gap-9 w-3/5 p-6'>
      {props.users.map(function(){

        return <Rightcard />
      })}
    </div>
  )
}

export default RightContext
