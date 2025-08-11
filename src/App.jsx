import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { URL } from './constents'
import Answers from './Components/Answers'

function App() {
  const [qustion, setQustion] = useState('')
  const[result,setResult]=useState(undefined)

const AskQustions = async () => {
  const payload = {
    contents: [
      {
        parts: [
          {
            text: qustion ,
          },
        ],
      },
    ],
  };

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': 'AIzaSyCBelrZ3aerp2JYfax6agQyN7GEF6uhgh4'
      },
      body: JSON.stringify(payload)
    });

  let  data = await response.json();
  // console.log("Gemini Response:",data);

  // 🟢 Extracting the answer text
  const answer = data.candidates?.[0]?.content?.parts?.[0]?.text;
  let dataString=answer.split('* ')
  dataString=dataString.map( (item)=> item.trim())
   setResult(dataString)
  console.log("Answer:", dataString);
  } catch (err) {
    console.error("Error:", err);
  }
};


  return (
    <>  
  <div className='grid grid-cols-5  h-screen text-center'>
     <div className='col-span-1 bg-zinc-800' >

     </div>

    <div className='col-span-4'>
        <div className="contaniner h-110  overflow-scroll">

          <div className='text-white'>
          <ul>

        
          { 
            result && result.map((item,index)=>( <li className='text-left p-1'> <Answers ans={item} key={index} /> </li> ))
          }
      </ul>
          
          </div>

        </div>
        
        <div className='bg-zinc-800 w-1/2 text-white m-auto p-1 pr-5 rounded-4xl border border-zinc-400 flex h-16'>
      <input type="text" placeholder='Ask me anything' value={qustion} onChange={(e)=>setQustion(e.target.value)}  className='w-full h-full outline-none p-3' />
       <button onClick={AskQustions}>Ask</button>
        </div>

    </div>

  </div>
    </>
  )
}

export default App
