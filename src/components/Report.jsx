import React from 'react'

function Report({timeFrame, setTimeFrame}) {
   
  return (
    <div className='bg-Navy-900 row-span-2 rounded-xl overflow-hidden'>
        <div className='flex flex-row md:flex-col bg-Purple-600 rounded-xl p-5 lg:p-7'>
            <img src="/images/image-jeremy.png" alt="profile" className='w-13 h-13 lg:w-15 lg:h-15 rounded-full border-2 border-white'></img>
            <div className="ml-4 md:ml-0 md:mt-5 lg:mt-8">
                <p className='text-white text-sm mb-1'>Report for</p>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-extralight text-white md:mb-8 lg:mb-10'>Jeremy Robson</h1>
            </div>
            
        </div>
        <div className='flex flex-row md:flex-col justify-between md:justify-baseline pt-4 pb-3 pl-5 pr-5 lg:p-7'>
            <p className={`md:pb-3 ${timeFrame==="daily" ? "text-white" : "text-Purple-500"} cursor-pointer`} onClick={() => {
                setTimeFrame("daily");
                }}>Daily</p>
            <p className={`md:pb-3 ${timeFrame==="weekly"? "text-white" : "text-Purple-500"} cursor-pointer`} onClick={() => setTimeFrame("weekly")}>Weekly</p>
            <p className={`${timeFrame==="monthly"? "text-white" : "text-Purple-500"} cursor-pointer`} onClick={() => setTimeFrame("monthly")}>Monthly</p>
        </div>
        
    </div>
  )
}

export default Report