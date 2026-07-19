import React, {useState, useEffect} from 'react';
import millify from 'millify';
//import { Link } from 'react-router-dom';

import CircularDeterminate from './Loader';
import {useGetCryptosQuery} from '../services/cryptoApi';
import {Grid, Card, CardHeader, CardMedia, CardContent, Typography, TextField, Link} from '@mui/material';

const Cryptocurrencies = ({simplified}) => {
  const count = simplified ? 10 : 100;
  const { data: cryptosList, isFetching } = useGetCryptosQuery(count);
  const [cryptos, setCryptos] = useState();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const filteredData = cryptosList?.data?.coins.filter((item) => item.name.toLowerCase().includes(searchTerm));
    setCryptos(filteredData);
  }, [cryptosList, searchTerm]);
  
  if (isFetching) return <CircularDeterminate/>;
  
  const inputProps = {
      step: 300,
    };
    return (
        <>
           {!simplified && (
             <div className="search-crypto">
               <TextField id="search cryptocurrency" label="Search a coin" variant="outlined" inputProps={inputProps}
                onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
               />
             </div>
            )}
          <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, lg: 10 }}>
            {cryptos?.map((currency) => (
               <Grid item  xs={12} sm={6} lg={4}>
                 <Link key={currency.uuid} href={`/crypto/${currency.uuid}`} underline="hover">
                   <Card sx={{bgcolor: 'background.paper',minWidth: 300,}}>
                       <CardHeader title={`${currency.rank}. ${currency.name}`} />
                       <CardMedia component="img" sx={{ width: 50 }} image={currency.iconUrl} alt="Crypto" />
                      {/*} <Avatar alt="Crypto Avatar" src={currency.iconUrl} />*/}
                       <CardContent>
                          <Typography variant="body1" color="text.primary">
                              Price: $ {millify(currency.price)}
                          </Typography>
                          <Typography variant="body1" color="text.primary">
                              Market Cap: $ {millify(currency.marketCap)}
                          </Typography>
                          <Typography variant="body1" color="text.primary">
                                Daily Change: {currency.change}%
                          </Typography>
                       </CardContent>
                    </Card>
                 </Link>
               </Grid>
            ))}

          </Grid>
        </>
    );
};

export default Cryptocurrencies;