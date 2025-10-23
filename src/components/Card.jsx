import React from 'react';
import { Card as MuiCard, CardContent, Typography, CardActions, Button } from '@mui/material';

const Card = ({ title, description }) => {
  return (
    <MuiCard sx={{ maxWidth: 345, mt: 2 }}>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </MuiCard>
  );
};

export default Card;
