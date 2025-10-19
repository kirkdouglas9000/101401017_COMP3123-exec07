import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Student from "./student";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

        <h1>Welcome to Fullstack Development - I</h1>
        <h3>React JS Programming Week09 Lab exercise</h3>

        <p>101401017</p>
        <p>Kirk Douglas</p>
        <p>George Brown College, Toronto</p>

        {/* <Student sid={101} fnm="Kirk" lnm="Douglas" result="Pass" city="Toronto" /> */}

      </header>
    </div>
  );
}

export default App;

