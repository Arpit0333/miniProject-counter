

const Inc=({value, changeValue})=>{
  return(
<div> 
  <button className="btn increase" onClick={()=>(changeValue(value + 1))}> 
    Increase
  </button>
</div>
  )
}
export default Inc;