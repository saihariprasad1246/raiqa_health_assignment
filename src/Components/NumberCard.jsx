import React from 'react'
import { IoClose } from "react-icons/io5";

function NumberCard({number,hash,handleDelete}) {
  return (
    <div className='flex w-full justify-between px-1 py-2 bg-gray-300 hover:bg-gray-400 items-center cursor-pointer'>
        <div  className='flex gap-1'>
             <p className='text-xl'>{number}</p>
        <p className='text-xl'>#{hash}</p>

        </div>
        <div onClick={()=>{
            handleDelete(number)
        }}><IoClose className='text-xl' /></div>
       
    </div>
  )
}

export default NumberCard