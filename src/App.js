import React from "react";
import Header from "./components/header/Header";
import MainForm from "./components/main-form/MainForm";
import "./App.css";



function App() {
  return (
    <>
      <Header/>
      <div className="main">
        <MainForm/>
      </div>
    </>
  );
}

export default App;
