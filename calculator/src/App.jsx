import { useState } from 'react'
import './App.css'

function App() {
  const [input , setInput] = useState('1+1');
  const [result , setResult] = useState(null);
  const handleSubmit = () =>{
    try{
      const y=eval(input)
      setResult(y);
      console.log(result);
    }
    catch(error){
      setResult(`Error: ${error.message}`);
    }

  };
  return (

        <div className="text-black flex flex-col space-y-10 w-[50%]">
          <h1 className="font-bold text-4xl">Simple Calculator</h1>
          <input type="text" value={input} onChange={(e)=> {setInput(e.target.value)}} className='border-2 p-3'/>
          <button className='text-white bg-black p-4' onClick={handleSubmit}>Submit</button>
          {result!=0 && <p>{result}</p>}
        </div>

  )
}

export default App
