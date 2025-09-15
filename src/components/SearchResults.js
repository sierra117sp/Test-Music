
import React, { useState } from 'react';
import Song from './Song';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { addSong } from '../redux/slices/librarySlice';

const ResultsContainer = styled.div`
  background: linear-gradient(90deg, #e3f2fd 0%, #bbdefb 100%);
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: 2rem 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 12px rgba(44,62,80,0.08);
`;
const ResultsTitle = styled.h2`
  color: ${({ theme }) => theme.primary};
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;
const SongItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
`;
const AddButton = styled.button`
  background: linear-gradient(90deg, ${({ theme }) => theme.primary} 0%, ${({ theme }) => theme.accent} 100%);
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(44,62,80,0.08);
  transition: background 0.2s;
  &:hover {
    background: linear-gradient(90deg, #1565c0 0%, #1e3c72 100%);
  }
`;

const SearchResults = () => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');

  const { results, loading, error } = useSelector(state => state.search);

  const handleAdd = (album) => {
    dispatch(addSong({
      id: album.idAlbum,
      title: album.strAlbum,
      artist: album.strArtist,
      album: album.strAlbum,
    }));
    setMessage('Álbum agregado a la biblioteca');
    setTimeout(() => setMessage(''), 1500);
  };

  if (loading) return <ResultsContainer><ResultsTitle>Cargando...</ResultsTitle></ResultsContainer>;
  if (error) return <ResultsContainer><ResultsTitle>Error: {error}</ResultsTitle></ResultsContainer>;

  return (
    <ResultsContainer>
      <ResultsTitle>Resultados de búsqueda</ResultsTitle>
      <p>{Array.isArray(results) ? results.length : 0}</p>
      {message && (
        <div style={{ color: '#1565c0', background: '#e3f2fd', padding: '0.5rem 1rem', borderRadius: '6px', marginBottom: '1rem', textAlign: 'center' }}>
          {message}
        </div>
      )}
      <div>
        {Array.isArray(results) && results.length > 0 ? (
          results.map(album => (
            <SongItem key={album.idAlbum}>
              <Link to={`/song/${album.idAlbum}`} style={{ textDecoration: 'none', flex: 1 }}>
                <Song 
                  titulo={album.strAlbum}
                  artista={album.strArtist}
                  album={album.strAlbum}
                  duracion={album.intYearReleased || ''}
                />
              </Link>
              <AddButton onClick={() => handleAdd(album)}>
                Agregar a mi biblioteca
              </AddButton>
            </SongItem>
          ))
        ) : (
          <div style={{ textAlign: 'center', color: '#888', marginTop: '1rem' }}>
            No se encontraron resultados.
          </div>
        )}
      </div>
    </ResultsContainer>
  );
};

export default SearchResults;
