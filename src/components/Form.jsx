import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const Form = () => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hello, ${name}!`);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <TextField
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        required
        margin="normal"
      />
      <Button variant="contained" type="submit">
        Submit
      </Button>
    </Box>
  );
};

export default Form;
