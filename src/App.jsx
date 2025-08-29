import React from "react"
import { useState } from "react"
import Inc from "./inc"
import Dec from "./Dec"
import Reset from "./Reset"
import "./App.css";

const Number=()=>{
 
const[num , setnum]= useState(0)


return(
  <div className="mainhead">
    <h1 className="heading"> NUMBER: {num} </h1>
    <div className="btn-group" >
    <Inc value={num} changeValue={setnum}/>
    <Dec value={num} changeValue={setnum}/>
    <Reset value={num} changeValue={setnum}/>
  </div>
  </div>
)

}

export default Number;