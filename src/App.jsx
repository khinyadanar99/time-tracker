import { useState } from 'react'
import './App.css'
import Cards from './components/Cards'
import Report from './components/Report'

function App() {

  const [timeFrame, setTimeFrame] = useState("weekly");

  return (
    <div className='w-screen min-h-screen flex justify-center items-center bg-Navy-950'>
      <div className='w-full m-5 mt-15 mb-15 md:min-w-3xl max-w-5xl grid md:grid-cols-4 md:grid-rows-2 gap-7'>
        <Report setTimeFrame={setTimeFrame} timeFrame={timeFrame} />
        <Cards timeFrame={timeFrame}/>
      </div>
    </div>
  )
}

export default App
