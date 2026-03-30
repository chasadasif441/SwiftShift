import { useState, useEffect } from "react";

function useCurrencyInfo (currency){
    const [data, setdata] = useState ({})
    useState (()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json`)
        .then((res)=> res.json())
        .then((res)=>setdata(res[currency]))
    },[])
}