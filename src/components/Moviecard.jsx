
function Moviecard({ movie, poster, name, watchlist, handleAddToWatchList, handleDeleteToWatchList }) {
  function doesContains(movie) {
    for (let i= 0; i<watchlist.length;i++) {
      if (watchlist[i].id === movie.id) {
        return true
      }
    }
    return false
  }
  return (
    <div>
      <div className='relative h-[40vh] w-[150px] bg-cover bg-center hover:scale-110 duration-300 rounded-xl flex flex-col' style={{ backgroundImage: `url(${poster})` }}>
        {doesContains(movie) ?
          <div className=" ml-3 mt-3 flex justify-center items-center w-8 h-8 bg-gray-900/60 rounded-lg" onClick={() => handleDeleteToWatchList(movie)}>&#10060;</div> : <div className=" ml-3 mt-3 flex justify-center items-center w-8 h-8 bg-gray-900/60 rounded-lg" onClick={() => handleAddToWatchList(movie)}>
            &#128151;
          </div>}

        <div className="absolute bottom-0 text-white text-sm text-center w-full p-2 bg-gray-900/60">{name}</div>
      </div>
    </div>
  )
}

export default Moviecard



//api key: https://api.tvmaze.com