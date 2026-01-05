
// import React, { useState } from 'react'

// const Practice= ()=> {
//   let [num, setNum]=useState(1);
//   let x=1;
//   const handleAdd = () =>{
//     setNum(2);
//   };
//   console.log(num);
  
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={handleAdd}>Add</button>
//     </div>
//   )
// }

// export default Practice

import React from 'react'

function Practice() {
  const name="Abinesh"
  return (
    <div>
      <h1>Hello {name}</h1>
    </div>
  )
}

export default Practice