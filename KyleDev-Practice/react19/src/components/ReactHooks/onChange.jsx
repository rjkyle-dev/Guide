import { useState, useEffect } from "react"




const Test = () => {

  const [name, setName] = useState('Guest')
  
  const handleSetName  = (e) => {
    setName(e.target.value);
  }

  return(
    <div>
       <input type="text" name="" id="" value={name} onChange={handleSetName} placeholder="Username" />
       Results:
       <h4>{name}</h4>
    </div>
  )
}

export default Test