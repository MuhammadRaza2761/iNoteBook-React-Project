
import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import NoteState from './context/NoteState';
import Alert from './components/Alert';
import Signup from "./components/signup";
import Login from "./components/login";
import { useState } from 'react';



function App(props) {

  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })

     setTimeout(() => {
            setAlert(null)
        }, 2000);
    }


    return (
      <NoteState>
        <Router>
          <Navbar showAlert={showAlert} />


          <Alert alert={alert} setAlert={setAlert} />
          

          <div className="container">
            <Routes>
              <Route path="/" element={<Home showAlert={showAlert} />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login showAlert={showAlert} />} />
              <Route path="/signup" element={<Signup showAlert={showAlert} />} />
            </Routes>
          </div>
        </Router>
      </NoteState>
    );
  }

  export default App;

