import './App.css'
import Banner from './components/Banner'
import Movies from './components/Movies'
import Navbar from './components/Navbar'
import Watchlist from './components/Watchlist'
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'

function App() {
  let[watchlist,setWachList]=useState([])

 let handleAddToWatchList=(movie)=>{
    let newWatchList=[...watchlist,movie];
    localStorage.setItem('localwatchlist',JSON.stringify(newWatchList))
    setWachList(newWatchList)
    console.log(newWatchList)
  }
  useEffect(()=>{
    let moviesfromWatchlist=localStorage.getItem('localwatchlist')
    if(!moviesfromWatchlist){
      return
    }
    setWachList(JSON.parse(moviesfromWatchlist))
  },[])

 let handleDeleteToWatchList=(movie)=>{
  let filteredWatchList=watchlist.filter((delmovie)=>{
    return delmovie.id !=movie.id;
  })
  setWachList(filteredWatchList);
 } 

  useEffect(()=>{
    console.log("updated watchlist:",watchlist)
  },[watchlist])

  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<> <Banner /> <Movies  handleAddToWatchList={handleAddToWatchList} handleDeleteToWatchList={handleDeleteToWatchList} watchlist={watchlist}/></>} />
          <Route path='/watchlist' element={<Watchlist watchlist={watchlist} handleDeleteToWatchList={handleDeleteToWatchList} setWatchList={setWachList}/>} />
        </Routes>
      </div>
    </>
  )
}

export default App
