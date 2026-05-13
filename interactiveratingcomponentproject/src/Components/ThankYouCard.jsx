import React from 'react'

function ThankYouCard({rating}){
  return(
    <div className='bg-[#232A34] w-[400px] h-[400px] rounded-2xl flex flex-col items-center justify-center gap-5 p-5'>
       <h2 className='text-white text-2xl font-bold'>Thank You!</h2>
       <p className='text-gray-400'>You selected <span className='text-[#Fc6D24] font-bold'>{rating}</span> out of 5</p>
    </div>
  )
}
export default ThankYouCard;