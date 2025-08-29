const Reset=({value , changeValue})=>{
  return(
    <div>
      <button className="btn reset" onClick={()=>changeValue(0)}
      > RESET </button>
    </div>
  )
}
export default Reset;