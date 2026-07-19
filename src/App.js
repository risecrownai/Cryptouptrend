import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import './App.css';
import { Exchanges, Homepage, News, Cryptocurrencies, CryptoDetails, Navbar } from './components';
//import { Layout, Typography, Space } from 'antd';

const App = () => {
  return (
  <div className="app">
    <div className="navbar">
      <Navbar />
    </div>
    <div className="main">
    <Container maxWidth="md">
        <div className="routes">
          <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="/exchanges" element={<Exchanges/>}/>
            <Route path="/cryptocurrencies" element={<Cryptocurrencies/>}/>
            <Route path="/crypto/:coinId" element={<CryptoDetails/>}/>
            <Route path="/news" element={<News/>}/>
          </Routes>   
        </div>
     </Container>
      <div className="footer">
        <Typography variant="h4" component="h1" gutterBottom>
          Copyright © 2021<br/>
          <Link to="/">
            Crypto-Meta Inc.
          </Link> 
          All Rights Reserved. 
        </Typography>
      
          <Link to="/">Home</Link>
          <Link to="/exchanges">Exchanges</Link>
          <Link to="/news">News</Link>
        
      </div>
    </div>
  </div>
  );
};

export default App;
