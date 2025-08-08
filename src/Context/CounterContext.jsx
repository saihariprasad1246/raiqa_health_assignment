import { createContext, useState,useEffect } from 'react';
import { getFromLocalStorage } from '../utils/storageFunctions';

import Loader from './../Components/Loader';


export const CounterContext = createContext();

export const CounterProvider = ({ children }) => {
  const [numbers, setNumbers] = useState([]);
  const [loading,setLoading]=useState(true);

  const fetchNumbersFromStorage = ()=>{
    const respone = getFromLocalStorage("Numbers");
    if(!respone.data || respone.data==null){
      setNumbers([])
      
      
    }else{
      setNumbers(respone.data)
    }
    setLoading(false)
    
  }


  useEffect(()=>{
    fetchNumbersFromStorage()
  },[])

  return (
    <>
    {
        loading==true ? (<Loader />) : ( 
            <CounterContext.Provider value={{ numbers, setNumbers}}>
      {children}
    </CounterContext.Provider>

        )
    }
    </>
)
  
};