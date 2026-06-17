import { useEffect, useRef } from "react";

const Test = ()=>{
 

  // let [number, setNumber] = ueState([0])
  let inputRef = useRef(null)

  useEffect(() => {
      console.log("Component Rendered!")
  })

  const handleClick = () => {
    // setNumber(n => n + 1);
   inputRef.current.focus();
   inputRef.current.style.backgroundColor = "blue";
  }
  
  return(
    <>
      <button onClick={handleClick}>
        Click Me
      </button>

      <input type="text" ref={inputRef}/>
    </>
  )

}

export default Test