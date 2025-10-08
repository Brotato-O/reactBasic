import { useState } from 'react'
import reactLogo from './react.svg'
import viteLogo from '/vite.svg'
import './App.scss'
import './../style/ToDo.scss'
import MyComponent from './test/MyComponent'
import ToDoApp from './TODO/ToDoApp'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NavBar from './navbar/NavBar'
import './../style/nav.scss'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>WEEEEEEE</h1>
      {/* <MyComponent /> */}
      {/* <ToDoApp /> */}
      
      <Router>
        <NavBar />
        <Routes>
          <Route path="/home" element={<h1>Home page</h1>} />
          <Route path="/test" element={<MyComponent />} />
          <Route path="/todo" element={<ToDoApp />} />
        </Routes>
      </Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  )
}

export default App
