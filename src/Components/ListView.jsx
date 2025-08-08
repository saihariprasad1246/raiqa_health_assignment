import React,{useContext,useState,useEffect} from 'react'
import { BsSortDown } from "react-icons/bs";
import { BsSortUp } from "react-icons/bs";
import { CounterContext } from '../Context/CounterContext';
import { removeNumber } from '../utils/storageFunctions';
import NumberCard from './NumberCard';

function ListView() {
    const { numbers,setNumbers } = useContext(CounterContext);
    const [numbersList, setNumbersList] = useState(numbers);
    const [order,setOrder] = useState(0)

    useEffect(()=>{
        setNumbersList(numbers);
    },[numbers])

const  handleSorting = ()=>{
    if(order===0){
        setOrder(1)
        return
    }
    setOrder(order==1?2:1)
}


const handleDelete = (value) => {
  removeNumber(value);
  const updatedList = numbers.filter((data) => data !== value);
  setNumbers(updatedList);
};

const sortedNumbers = () => {
  if (order === 0) return [...numbersList];
  return [...numbersList].sort((a, b) => (order === 1 ? a - b : b - a));
};



  return (
    <div className='w-full px-2 py-3 bg-white flex flex-col'>
        <div className='flex justify-between w-full items-center'>
            <h3>Numbers List</h3>
            <div className='flex gap-1'>
                <button onClick={()=>setOrder(0)} className='p-2 rounded-xl text-red-500 border-2 border-red-500  hover:bg-red-300  cursor-pointer'>Reset</button>
                <button onClick={handleSorting} className='p-2 bg-blue-500 rounded-xl flex items-center gap-1 cursor-pointer hover:bg-blue-700'>Sort{order==2?<BsSortDown />:<BsSortUp />}</button>

            </div>

        </div>
        <div className='flex flex-col gap-2 mt-3 '>
            {
  sortedNumbers().map((value, index) => (
    <div key={index}>
      <NumberCard
        number={value}
        hash={numbers.indexOf(value) + 1}
        handleDelete={handleDelete}
      />
    </div>
  ))
}



        </div>


    </div>
  )
}

export default ListView