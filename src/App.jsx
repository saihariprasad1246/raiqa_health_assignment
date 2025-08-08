import {CounterProvider} from "./Context/CounterContext"
import Counter from './Components/Counter';
import ListView from './Components/ListView';



function App() {


  return (
    <CounterProvider>
      <div className="flex justify-center w-full h-screen bg-emerald-50 pt-7" id="container">
        <div className="w-[350px] flex flex-col gap-2 ">
          <header className="flex justify-center w-full mb-6">
            <h3 className="text-3xl font-semibold">Counter & List App</h3>

          </header>
          <Counter />
          <ListView />

        </div>

      </div>
     
      
    </CounterProvider>
  )
}

export default App
