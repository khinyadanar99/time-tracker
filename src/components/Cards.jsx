import React from 'react'
import Card from './Card'
import data from "../data.json";

function Cards({timeFrame}) {
    console.log(timeFrame)
  return (

    <>
        {data.map((item) => (
            <Card
                key={item.id}
                title={item.title}
                color={item.color}
                icon={item.icon}
                current={item.timeframes[timeFrame].current}
                previous={item.timeframes[timeFrame].previous}
            />
        ))}
    </>
    
  )
}

export default Cards