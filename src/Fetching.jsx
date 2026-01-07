import React, { useEffect, useState } from 'react'

function Fetching() {

    const [quotes, setQuotes] = useState([])

    useEffect(()=>{
        fetch("https://dummyjson.com/quotes")
        .then((res) => res.json())
        .then(data=>setQuotes(data.quotes.slice(0,10)))
        .catch((err)=>console.log("Fetch is facing error",err))
    },[])
  return (
    <div>
        {quotes.map((qut)=>(<h1>{qut.quote}</h1>))}
    </div>
  )
}

export default Fetching