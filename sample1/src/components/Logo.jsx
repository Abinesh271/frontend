// import React from 'react'
// import './Port.css'

// function Logo() {
//   return (
//     <div className='main'>
//       <div>
//         <a href="#" class="logo" style="color:">Portfolio</a>


//             <nav class="titanic">
//                 <a href="Home" class="link"><span><i class="fa-solid fa-house"></i></span>Home</a>
//                 <a href="About" class="link"> <span><i class="fa-solid fa-circle-user"></i></span>About</a>
//                 <a href="Contact" class="link"> <span><i class="fa-solid fa-phone"></i></span>Contact</a>
//                 <a href="Project" class="link"><span><i class="fa-solid fa-file"></i></span>Project</a>
//                 <a href="" class="link"><span><i class="fa-solid fa-user-graduate"></i></span>Education</a>
//                 <a href="" class="link"><span></span>skills</a>
//                 <a href="" class="link"><span></span>summary</a>
//             </nav>
//       </div>

//     </div>
//   )
// }

// export default Logo

import React from 'react'

function Logo(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h3>{props.No}</h3>

    </div>
  )
}

export default Logo
