import React, { useState } from 'react';

function Watchlist({ watchlist, handleDeleteToWatchList, setWatchList }) {
  const [searchFilter, setSearchFilter] = useState('');

  const handleSearchFilter = (e) => {
    setSearchFilter(e.target.value);
  };

  const sortIncreasing = () => {
    const sorted = [...watchlist].sort(
      (a, b) =>
        (a.show.rating?.average || 0) -
        (b.show.rating?.average || 0)
    );
    setWatchList(sorted);
  };

  const sortDecreasing = () => {
    const sorted = [...watchlist].sort(
      (a, b) =>
        (b.show.rating?.average || 0) -
        (a.show.rating?.average || 0)
    );
    setWatchList(sorted);
  };

  const increasePopularity = () => {
    const sortedPopularity = [...watchlist].sort(
      (a, b) => (a.show.weight || 0) - (b.show.weight || 0)
    );
    setWatchList(sortedPopularity);
  };

  const decreasePopularity = () => {
    const sortedPopularity = [...watchlist].sort(
      (a, b) => (b.show.weight || 0) - (a.show.weight || 0)
    );
    setWatchList(sortedPopularity);
  };

  return (
    <>
      <div className="flex flex-row flex-wrap justify-center m-5">
        <div className="h-[2rem] w-[6rem] text-white font-bold flex justify-center items-center bg-blue-400 rounded-lg mx-2">
          All Genres
        </div>
        <div className="h-[2rem] w-[6rem] text-white font-bold flex justify-center items-center bg-gray-400/50 rounded-lg mx-2">
          All Genres
        </div>
      </div>

      <div className="flex justify-center my-5">
        <input
          onChange={handleSearchFilter}
          value={searchFilter}
          type="text"
          placeholder="Search Movies"
          className="bg-gray-300 h-[3rem] w-[300px] text-center outline-none"
        />
      </div>

      <div className="rounded-lg border border-gray-200 m-5">
        <table className="text-gray-500 text-center w-full">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>

              <th>
                <div className='flex justify-center gap-2'>
                  <div onClick={sortIncreasing}>
                    <i className="fa-solid fa-arrow-up"></i>
                  </div>
                  <div>Rating</div>
                  <div onClick={sortDecreasing}>
                    <i className="fa-solid fa-arrow-down"></i>
                  </div>
                </div>
              </th>

              <th>
                <div className='flex justify-center gap-2'>
                  <div onClick={increasePopularity}>
                    <i className="fa-solid fa-arrow-up"></i>
                  </div>
                  <div>Popularity</div>
                  <div onClick={decreasePopularity}>
                    <i className="fa-solid fa-arrow-down"></i>
                  </div>
                </div>
              </th>

              <th>Genre</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {watchlist
              .filter(movie =>
                movie.show.name
                  ?.toLowerCase()
                  .includes(searchFilter.toLowerCase())
              )
              .map(movie => (
                <tr key={movie.show.id} className="border-b-2">
                  <td className="flex flex-col items-center justify-center">
                    <img
                      className="w-[7rem] p-2"
                      src={movie.show.image?.medium}
                      alt={movie.show.name}
                    />
                    <div>{movie.show.name}</div>
                  </td>

                  <td className="font-bold">
                    {movie.show.rating?.average ?? "N/A"}
                  </td>

                  <td>{movie.show.weight ?? "N/A"}</td>

                  <td>
                    {movie.show.genres?.join(", ") || "N/A"}
                  </td>

                  <td>
                    <div
                      onClick={() => handleDeleteToWatchList(movie)}
                      className="text-red-900 cursor-pointer"
                    >
                      Delete
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
