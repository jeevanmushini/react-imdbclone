import React from 'react'

function Pagination() {
  return (
    <div className='bg-gray-400 p-4 m-4 flex justify-center space-x-5'>
        <div ><i class="fa-sharp fa-solid fa-arrow-left"></i></div>
        <div className='font-extrabold'>2</div>
        <div><i class="fa-solid fa-arrow-right"></i></div>
    </div>
  )
}

export default Pagination