import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';
import Header from './components/Header';
import SearchResults from './components/SearchResults';
import Library from './components/Library';
import SearchBar from './components/SearchBar';
import useFetch from './hooks/useFetch';
import SongDetail from './components/SongDetail';

const App = () => {

  // ...eliminar estado local y hooks de búsqueda...

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <div className='App'>
          <Header />
          <main className='main-content'>
            <Routes>
              <Route path='/' element={
                <>
                  <SearchBar />
                  <SearchResults />
                  <Library />
                </>
              } />
              <Route path='/song/:id' element={<SongDetail />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;