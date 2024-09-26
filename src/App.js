// import "./App.css";
// import { Layout } from "./components/Layout/Layout";

// function App() {
//   return <Layout/>;
// }

// export default App;

import "./App.css"; // Import your CSS file
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout'; // Import your Layout component

const App = () => {
  return (
      <Layout /> 
  );
};

export default App;
