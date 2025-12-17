// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import React from 'react'
import { Box } from '@mui/material';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import HomeStart from "./pages/imageSlider"
import "./pages/imageSlider.css"
import Slider from "./pages/slider"
import "./pages/slider.css"
import TopPicks from "./pages/topPicks"
import "./pages/topPicks.css"
import Cards from "./pages/feedback"
import "./pages/feedback.css"


const HomePage = () => (
  <>
    <Box>
      <HomeStart />
    </Box>
    <Box>
      <Slider />
    </Box>
    <Box>
      <TopPicks />
    </Box>
    <Box>
      <Cards />
    </Box>
  </>
);

function App() {
  return (
    <Box>
    <div className='content'>
      <Router>
          {/* <Navbar /> */}
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
          {/* <Footer /> */}
      </Router>    
    </div>
    </Box>
  );
}

export default App;
