import "./App.css";
import About from "./Components/About.js";
import Navbar from "./Components/Navbar.js";
import TextForm from "./Components/TextForm.js";
import Alert from "./Components/Alert.js";
import {
  HashRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import React, { useState } from "react";

function App() {
  const [mode, setMode] = useState("light");
  const [themeColor, setThemeColor] = useState("default");
  const [alert, setAlert] = useState(null);
  const box = document.getElementById("mybox");
  const heading = document.getElementById("myheading");
  const funcDiv = document.getElementById("func");

  const showAlert = (message, type) => {
  setAlert({
    msg: message,
    type: type,
  });
  setTimeout(() => {
    setAlert(null);
  }, 2000);
};

const forRed = () => {
  setThemeColor("red");
  document.body.style.backgroundColor = "#fa0808e0";
  if (box) box.style.backgroundColor = "#d46161";
  if (heading) heading.style.color = "#041dfa";
  if (funcDiv) {
    const buttons = funcDiv.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].style.backgroundColor = "#8c0c0c";
    }
  }
  showAlert("Red Mode is enabled", "success");
};

const forYellow = () => {
  setThemeColor("yellow");
  document.body.style.backgroundColor = "#ffea00";
  if (box) box.style.backgroundColor = "#eee479";
  if (heading) heading.style.color = "#ff00dd";
  if (funcDiv) {
    const buttons = funcDiv.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].style.backgroundColor = "#8b8208";
    }
  }
  showAlert("Yellow Mode is enabled", "success");
};

const forGreen = () => {
  setThemeColor("green");
  document.body.style.backgroundColor = "#166d06";
  if (box) box.style.backgroundColor = "#9cf286";
  if (heading) heading.style.color = "#9900ff";
  if (funcDiv) {
    const buttons = funcDiv.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].style.backgroundColor = "#2b8b08";
    }
  }
  showAlert("Green Mode is enabled", "success");
};

const toggleMode = () => {
  setThemeColor("default");
  if (mode === "light") {
    setMode("dark");
    document.body.style.backgroundColor = "#132133";
    if (box) {
      box.style.backgroundColor = "grey";
      box.style.color = "white";
      heading.style.color = "white";
    }
    if (funcDiv) {
    const buttons = funcDiv.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].style.backgroundColor = "#082bf1";
    }
  }
    showAlert("Dark Mode is enabled", "success");
  } else {
    setMode("light");
    if (funcDiv) {
    const buttons = funcDiv.getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].style.backgroundColor = "#082bf1";
    }
  }
    document.body.style.backgroundColor = "white";
    if (box) {
      box.style.backgroundColor = "white";
      box.style.color = "black";
      heading.style.color = "black";
    }
    showAlert("Light Mode is enabled", "success");
  }
};
  return (
    <>
      <Router>
        <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode} forRed={forRed} forGreen={forGreen} forYellow={forYellow}/>
        <Alert alert={alert}/>
        <div className="container my-4">
          <Routes>
            <Route exact path="/about" element={<About mode={mode} themeColor={themeColor} />} />
            <Route exact path="/" element={<TextForm showAlert={showAlert} 
            heading="Try TextUtils - Word Counter, Character Counter, Remove Extra Spaces" mode={mode}/>}/>
          </Routes>
        </div>
     </Router>
    </>
  );
}

export default App;
