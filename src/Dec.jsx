
const Dec=({value, changeValue})=>{
  return(
<div> 
  <button className="btn decrease" onClick={()=>(changeValue(value - 1))}> 
    Decrease
  </button>
</div>
  )
}
export default Dec;