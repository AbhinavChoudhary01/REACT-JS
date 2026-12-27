import React , {useState}from 'react';

const App = () => { 

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const[task,setTask] = useState([])

  const submitHandler =(e)=>{
    e.preventDefault()
    
    const copyTask = [...task];

    copyTask.push({title,details})

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

   const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={ (e) =>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>

        <h1 className='text-5xl mb-2 font-bold'>ADD NOTES</h1>

        {/*phla input for heading */}
          <input
            type="text"
            placeholder='Notes Heading'
            className='px-5 w-full py-2 border-2 rounded outline-none'
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
          />

        {/* detailed input*/}
          <textarea
            type="text"
            placeholder='Write your notes'
            className='px-5 w-full h-40 py-2 border-2 rounded outline-none flex items-start flex-row '
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}
          />

          <button className='bg-white w-full text-black px-5 py-2 rounded font-bold active:bg-gray-400 '>
            ADD NOTES
          </button>

      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-5xl font-bold'>Resent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
            {task.map(function(elem,idx){
              return <div key={idx} className=" flex  justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 px-3 py-1 bg-[url('https://imgs.search.brave.com/b9nc5BMwJ963hopkarex8iyCPZDL5oVweOdhvT2icjI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/NTg0LzQ2Mi9zbWFs/bC9ibGFuay1zcGFj/ZS13aGl0ZS1zdGlj/a3ktbm90ZS1wbmcu/cG5n')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-2xs rounded  text-white'>Delete</button>
            </div>
            })}
        </div>
      </div>
    </div>
  )
}

export default App
