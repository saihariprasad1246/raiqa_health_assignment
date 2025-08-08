import React,{useState,useContext} from 'react'
import { addNumber } from '../utils/storageFunctions'
import { CounterContext } from '../Context/CounterContext'

function Counter() {
    const [count,setCount] = useState(0)
    const {numbers,setNumbers} = useContext(CounterContext)

    const handledecrement=()=>{
        if(count==0){
            alert("Number is already zero")
            return
        }else{
            setCount(count-1)
        }
    }

    const handleincrement= ()=>{
        setCount(count+1)
    }


    const handleAdd = ()=>{
        if(count==0){
            alert("Number Should be greater than zero to add to the list")
            return
        }else{
            console.log(numbers)
            if(numbers.indexOf(count)!=-1){
                alert("Number already exists")
                return
            }else{
               const response= addNumber(count);
               if(response.status=="success"){
                setNumbers([...numbers,count])
                alert(response.data)
                return
               }else{
                alert(response.data)
               }
            }
           
        }
    }

  return (
    <div className='flex p-3 flex-col w-full bg-white '>
        <h4 className='text-2xl font-bold'>Counter</h4>
        <div className='flex justify-center gap-6 w-full items-center mb-4'>
            <h6 className='border-blue-500 rounded-full text-2xl px-3 cursor-pointer py-1 border-2' onClick={handledecrement}>-</h6>
           <h3>{count}</h3>
           <h6  className='border-blue-500 rounded-full text-2xl px-3 cursor-pointer py-1 border-2' onClick={handleincrement}>+</h6> 
        </div>
        <div className='text-center text-white py-3 w-full bg-blue-500 rounded-xl cursor-pointer hover:bg-blue-700' onClick={handleAdd}>
           Add to List
        </div>

    </div>
  )
}

export default Counter