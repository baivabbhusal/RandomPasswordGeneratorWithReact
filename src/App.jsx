import { useCallback, useEffect, useState } from "react";

function App() {
  const [length,setLength]=useState(8);
  const [number,setNumber]=useState(false);
  const [character,setCharacter]=useState(false);
  const [password,setPassword]=useState("");

  const passwordGenerator=useCallback(()=>{
    let pass="";
    let string='ABCDEFGHIJKLMNOPWRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if(number) string+="0123456789";
    if(character) string+="`~!@#$%^&*()_+-{}[]";

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*string.length+1);
      pass+=string.charAt(char);
    }
    setPassword(pass)

    
  },[length,character,number,password])

  useEffect(()=>{
    passwordGenerator();

  },[length,character,number,setPassword])
return (
<div className="w-full h-screen bg-black flex justify-center items-center">
  <div className="bg-slate-400 h-1/4 w-1/2 rounded-2xl flex-cols justify-center item-center">
      <div className="w-1/2 flex ml-50 mt-10 mb-10">
    <input type="text" value={password} readOnly className="bg-white border p-2 rounded w-full" ></input>
    <button className="bg-blue-500 text-white p-2 border border-black rounded">Copy</button>
  </div>
  
<div className="flex gap-2 justify-center">

    <input type="range"  min="8" max="50" value={length} id="length" onChange={(e)=>setLength(e.target.value)}></input>
  <label for="length" className="text-3xl">length:{length}</label>
  <input type="checkbox" value="number" name="number" className="w-7" 
  onChange={(e)=>setNumber(!number)}></input>
    <label for="number" className="text-3xl">Numbers</label>
  <input type="checkbox" value="characters" name="characters" className="w-7" onChange={(e)=>setCharacter((prev)=>!prev)}></input>
    <label className="text-3xl">characters</label>
</div>
    
  </div>
</div>
)
}

export default App
