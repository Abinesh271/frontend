import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import About from './components/About'
// import Home from './components/Home'
// import Logo from './components/Logo'
import Project from './components/project'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <About/> */}
      {/* <Home/> */}
    {/* <Logo/> */}
      <Project/>
    </>
  )
}

export default App



//errors

// import React, { useState } from 'react'

// const[data,setdata]=useState(20);


// function App() {
//   setdata(data+100)
//   return (
//     <div>
//       <h1>data</h1>
//       <button onClick={demo}>Click</button>
//     </div>
//   )
// }

// export default App

// import React, { useState } from "react";

// function App() {
//   const [data, setData] = useState(0)

//   const demo = () =>{
//     setData(data+100);
//   };

//   return (
//     <div>
//       <h1>{data}</h1>
//       <button onClick={demo}>Click</button>
//     </div>
//   );
// }

// export default App;

//boolean
 
// import React, {useState}from 'react';

// function App() {
//   const[show, setShow] = useState(true);
//   return (
//     <button onClick={()=>{setShow(!show)}}>{show?"light":"dark"}</button>
//   );
// }

// export default App;


//array errors
// import React, { useState } from 'react'

// function App() {
//   const friends = [Abinesh, Manoj, Sathishkumar, Rooban, Vijay, Lakshmanan, Arun, Tharun, Solairaja, Periyasamy ];
//   const [friends, setFriends] = useState(0);
//   const nextFriend = () => {
//     setIndex((friends + 1) % friends.length);
//   };

//   return (
//      <button onClick={nextFriend}>
//       {friends[friends]}
//     </button>
//   );
// }

// export default App;


// import React, { useState } from 'react';

// function App() {
//   const friends = [
//     "Abinesh", "Manoj", "Sathishkumar", "Rooban", "Vijay",
//     "Lakshmanan", "Arun", "Tharun", "Solairaja", "Periyasamy"
//   ];

//   const [index, setIndex] = useState(0);

//   const nextFriend = () => {
//     setIndex((index + 1) % friends.length);
//   };

//   return (
//     <button onClick={nextFriend}>
//       {friends[index]}
//     </button>
//   );
// }

// export default App;














// import {useState} from 'react'

// function App() {

//   const arr =["Abinesh", "Manoj", "Sathishkumar", "Rooban", "Vijay","Lakshmanan", "Arun", "Tharun", "Solairaja", "Periyasamy"];
//   const [index, setIndex] = useState(0);

//   const next = () => {
//     setIndex((prev) => (prev+1) % arr.length);
//   };

 

//   const prev = () => {
//     setIndex((prev) => (prev-1 < 0 ?  arr.length - 1 : prev -1));
//   };

//   return (
//     <div>
//       <h1>{arr[index]}</h1>
//       <div id=''>
        
//         <button className='name' onClick={prev}>Previous</button>
//         <button className='name1' onClick={next}>Next</button>
//       </div>
//     </div>
//   );
// }

// export default App;


//card

// import React from "react";

// function Card({ id, name, email, address }) {
//   return (
//     <div style={{
//       border: "1px solid #ccc",
//       padding: "15px",
//       margin: "10px",
//       borderRadius: "10px",
//       width: "250px",
//       backgroundColor: "#f7f7f7"
//     }}>
//       <h3>ID: {id}</h3>
//       <p><strong>Name:</strong> {name}</p>
//       <p><strong>Email:</strong> {email}</p>
//       <p><strong>Address:</strong> {address}</p>
//     </div>
//   );
// }

// export default Card;
