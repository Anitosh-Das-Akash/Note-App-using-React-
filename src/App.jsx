import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { X } from 'lucide-react';

function App() {
  const[title,setTitle]=useState('');
  const[details,setDetails]=useState('');

  const [task,setTask]=useState([]);

  const submitHandler=(e)=>{

     e.preventDefault();

     const copyTask=[...task];
     copyTask.push({title,details});

     setTask(copyTask);


    console.log(task);
    

    setTitle('');
    setDetails('');
   

  }

  const deleteNote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <>
      <div className='h-screen bg-black text-white lg:flex'>

        <form className='flex items-start p-10 flex-col gap-4 lg:w-1/2'
        onSubmit={(e)=>{
          submitHandler(e);
        }}
        >
          <h1 className='text-4xl font-bold'>Your Notes</h1>
          

            <input type="text" placeholder='Enter Notes Heading!' 
            className='px-5 w-full font-medium py-2 border-2 outline-none rounded'

            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
            />
            <textarea
            
            type='text'
            placeholder='Write Details'
            className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
            value={details}

            onChange={(e)=>{

              setDetails(e.target.value);

            }}
            
            
            />
            <button className='bg-white font-medium w-full outline-none text-black px-5 py-2'>Add Note</button>

          
        </form>


        <div className=' p-20 lg:w-1/2 lg:border-l-2'>
          <h1 className='text-4xl font-bold'>Your Notes</h1>
          <div className='flex flex-wrap gap-5 mt-5 overflow-auto h-[90%] items-start justify-start'>
              {
                task.map(function(elm,idx){
                  return <div key={idx} className='flex flex-col justify-between items-start h-52 relative w-40 rounded-2xl bg-white pl-4 text-black px-4 py-9 pt-9 pb-5  bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover'>

                  
                    <h3 className='leading-tight text-xl font-bold'>{elm.title}</h3>
                    <p className='mt-2 leading-tight font-medium text-gray-700'>{elm.details}</p>

                    <button onClick={()=>{
                      deleteNote(idx)
                    }} className='w-full bg-red-500 cursor-pointer active:scale-95 text-white py-1 text-xs rounded font-bold'>Delete</button>
                  </div>
              
                })
              }

          </div>

        </div>
        

      </div>
    </>
  )
}

export default App
