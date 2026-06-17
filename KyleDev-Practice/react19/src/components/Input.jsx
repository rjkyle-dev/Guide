import { useState } from "react"



const Input = ({labelName, type, placeholder, value, htmlFor, id}) => {


  return(
    <>
      <label 
      htmlFor={htmlFor} >{labelName}</label>
      <input 
      type={type} 
      placeholder={placeholder} className="border-black border"  
      id={id}
      />
    </>
  )
}

export default Input;