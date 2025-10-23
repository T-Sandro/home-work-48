import React from 'react';
import Header from './components/Header';
import Form from './components/Form';
import Card from './components/Card';
import { Container } from '@mui/material';

function App() {
  return (
    <>
      <Header />
      <Container sx={{ mt: 4 }}>
        <Form />
        <Card title="Card Title" description="This is a sample description." />
      </Container>
    </>
  );
}

export default App;
