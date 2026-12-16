
import RightCardContent from './RightCardContent'

const Rightcard = () => {
  return (
    <div className='h-full shrink-0 w-90 overflow-hidden relative rounded-4xl'>
      <img className='h-full w-full object-cover ' src="https://images.unsplash.com/photo-1687181463672-5a450f2bd9d5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt=""></img>
      <RightCardContent />
    </div>
  )
}

export default Rightcard
