// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// // import About from './components/About'
// // import Home from './components/Home'
// // import Logo from './components/Logo'
// import Project from './Components/Project'
// // import { BrowserRouter, Routes, Route} from "react-router-dom";
// // import Practice from './components/Practice'
// // import Login from "./Login"

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       {/* <About/> */}
//       {/* <Home/> */}
//     {/* <Logo/> */}
//       {/* <Practice/> */}
//       <Project/>
    
         
      
//     </>
//   )
// }

// export default App

import { useState } from 'react'

import './App.css'

import Project from './Components/Project'

import Login from "./components/Login"

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

function App() {

  return (

      <Router>
        <Routes>
          <Route
          path="/"
          element= {<Project/>}
          />
          <Route
          path="/login"
          element= {<Login/>}
          />
        </Routes>
      </Router>
  );
}

export default App;