import React, { useEffect, useState } from 'react'

function Answers({ans,key}) {
    const[heading,setHeading]=useState(false)
    console.log(key,ans)

    useEffect(()=>{
    let res=checkHEading(ans)
    if(res){
setHeading(true)
    }
        
    },[])

    function checkHEading(str){
        return /^(\*)(\*)(\.*)\*$/.test(str)
    }
  return (
    <div> 
       
        {heading ? <span className='py-2 block'>{ans}</span>:<span>{ans}</span>}
        </div>
  )
}

export default Answers