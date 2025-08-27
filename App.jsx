import React, { useState } from 'react'
import Clock from './Clock';

const App = () => {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button onClick={()=> setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
      {show && <Clock/>}
    </div>
  )
}

export default App