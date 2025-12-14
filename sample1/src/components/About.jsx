// import React from 'react'
// import './About.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';



// function About() {
//   return (
//     <div>
//       <nav className='navbar'>
//          <a href="">Home/</a>
//         <a href="Home.jsx">Chennai/</a>
//         <a href="#">Mumbai/</a>
//         <a href="#">Bangalore/</a>
//       </nav>

//       <h1 className="title">
//         <span className="green">Welcome</span>{" "}
//         <span className="white">To</span>{" "}
//         <span className="blue">India</span>{" "}
        
//       </h1>

      
      
//     </div>
//   )
// }

// export default About;    
// function Abi() {
//   return (
//     <div className="card" style={{ width: "18rem", backgroundColor: "red", boxShadow:"5px 6px", color:"gray"}} >
//       <img
//         src="c:\Users\Abinesh\OneDrive\Pictures\pinterest\download.jpg"
//         className="card-img-top"
//         alt="Card"
//       />

//       <div className="card-body">
//         <h5 className="card-title">Card title</h5>
//         <p className="card-text">
//           Some quick example text to build on the card title and make up the bulk
//           of the card’s content.
//         </p>
//         <a href="#" className="btn btn-primary">
//           Go somewhere
//         </a>
//       </div>
//     </div>
//   );
// }


// function About() {
//   return (
//     <div>About</div>
  
//   )
// }



// export{Abi,About};


import React from 'react'
import Logo from "./Logo"

function About() {
  const userData ={
    name:"Abinesh",
    phone:8525926506
  }
  return (
    <div>
      <h1 style={{color:'purple'}}>Hello</h1>
       <Logo name={userData.name} No={userData.phone}/>
    </div>
   
  )
}

export default About;
