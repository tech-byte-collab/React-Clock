import React , {useState , useEffect} from 'react'

const Clock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    console.log("Component mounted");
    const timer = setInterval(() => {
      console.log("Component updated");
      setTime(new Date())
    }, 1000);
    return () => clearInterval(timer);
  }, [])

  return (
    <div>
      <h1>{time.toLocaleTimeString()}</h1>
    </div>
  )
}

export default Clock