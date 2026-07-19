import React from 'react';
import {Stack, LinearProgress, CircularProgress} from '@mui/material';

export default function CircularDeterminate() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 10));
    }, 800);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2} direction="row">
      <LinearProgress color="secondary" />
      <LinearProgress color="success" />
      <LinearProgress color="inherit" />
      <CircularProgress color="secondary" size={50} thickness={8} />
      <CircularProgress color="success" size={50} thickness={8}/>
      <CircularProgress color="inherit" size={50} thickness={8}/>
      <CircularProgress variant="determinate" value={progress} />
    </Stack>
  );
}