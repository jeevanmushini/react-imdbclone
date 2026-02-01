import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Moviecard from './Moviecard'
import Pagination from './Pagination'

function Movies({handleAddToWatchList,handleDeleteToWatchList,watchlist}) {
  const[movies,setMovies]=useState([]) 
    useEffect(()=>{
      axios.get('https://api.tvmaze.com/schedule').then(function(res){
        setMovies(res.data);
      })
    },[])
  return (
    <div className='p-5'>
      <div className='text-xl text-extrabold text-center m-5'>Trending Movies</div>
      <div className='flex flex-row flex-wrap gap-8 justify-around'>
        {movies.map((movie)=>{
         return <Moviecard key={movie.id} poster={movie.show.image?.medium} name={movie.show.name} movie={movie} handleAddToWatchList={handleAddToWatchList} handleDeleteToWatchList={handleDeleteToWatchList} watchlist={watchlist} />
        })}
      </div>
      <Pagination/>
    </div>
  )
}

export default Movies