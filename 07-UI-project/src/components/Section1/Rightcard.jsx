
import RightCardContent from './RightCardContent'

const Rightcard = (props) => {
  return (
    <div className='h-full shrink-0 w-90 overflow-hidden relative rounded-4xl'>
      <img className='h-full w-full object-cover ' src={props.img} alt=""></img>
      <RightCardContent  tag={props.tag} color={props.color} intro={props.intro} id={props.id} />
    </div>
  )
}

export default Rightcard
