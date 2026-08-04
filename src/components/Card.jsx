import React from 'react';

function Card({title, color, icon, current, previous}) {

    return (
    
    
    <div className={`${color} relative pt-8 z-10 overflow-hidden rounded-xl`}>
        <img src={`/images/${icon}`} alt="icon" className='w-14 absolute right-4 -top-2 z-20 cursor-pointer'></img>
        <div className='bg-Navy-900 relative z-30 p-5 lg:p-7 rounded-xl cursor-pointer hover:bg-Purple-600'>
            <div className='flex justify-between items-center'>
                <h3 className='text-white text-md md:text-lg'>{title}</h3>
                <img src="/images/icon-ellipsis.svg" alt="icon" ></img>
            </div>

            <div className='flex flex-row md:flex-col justify-between mt-1 md:mt-5 items-center md:items-baseline md:justify-baseline'>
                <h2 className='text-white text-2xl md:text-4xl lg:text-5xl font-extralight'>{current}hrs</h2>
                <p className='text-Purple-500'>Last week - {previous}hrs</p>
            </div>
        </div>
    </div>
    
  )
}

export default Card