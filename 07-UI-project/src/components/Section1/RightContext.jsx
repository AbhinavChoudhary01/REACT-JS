import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Rightcard from './Rightcard'

const RightContext = (props) => {
  console.log(props.users);
  return (
    <div id='right' className='h-full overflow-x-auto rounded-4xl flex flex-nowrap gap-9 w-3/5 p-6'>
      {props.users.map(function(elem,idx){

        return <Rightcard   key={idx}img={elem.img} id={idx} color={elem.color} intro={elem.intro} tag={elem.tag} />
      })}
    </div>
  )
}

export default RightContext
