import React from 'react';
import millify from 'millify';
import {Typography, Grid} from '@mui/material';
import { Link } from 'react-router-dom';

import CircularDeterminate from './Loader';
import { useGetCryptosQuery } from '../services/cryptoApi';
import Cryptocurrencies from './Cryptocurrencies';
import News from './News';

//const { Typography } = Typography;

const Homepage = () => {
    const { data, isFetching } = useGetCryptosQuery(10);
    const globalStats = data?.data?.stats;
    
   if (isFetching) return <CircularDeterminate />;
   console.log(data);
    return (
        <>
        <Typography variant="h6" component="h1" color="text.secondary" align="center" gutterBottom>
          Global Crypto Stats
        </Typography>
        <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
          <Grid item="true" xs={12} sm={6} md={6}>Total Cryptocurrencies {millify(globalStats.total)}</Grid>
          <Grid item="true" xs={12} sm={6} md={6}>Total Exchanges  {millify(globalStats.totalExchanges)}</Grid>
          <Grid item="true" xs={12} sm={6} md={6}>Total Market Cap  ${millify(globalStats.totalMarketCap)}</Grid>
          <Grid item="true" xs={12} sm={6} md={6}>Total 24h Volume  ${millify(globalStats.total24hVolume)}</Grid>
          <Grid item="true" xs={12} sm={6} md={6}>Total Markets  {millify(globalStats.totalMarkets)}</Grid>
        </Grid>
      <div className="main" align="left">
        <Typography variant="h6" color="text.primary">Top 10 Cryptos In The World   </Typography>
        <Typography variant="body1" color="text.secondary" align="right"><Link to="/cryptocurrencies">Show more</Link></Typography>
      </div>
      <Cryptocurrencies simplified />
      <div className="main" align="left">
        <Typography variant="h6" color="text.primary">Latest Crypto News   </Typography>
        <Typography variant="body1" color="text.secondary" align="right"><Link to="/news">Show more</Link></Typography>
      </div>
      {/*<News simplified />*/}
      </>
    );
};

export default Homepage;