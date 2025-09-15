
import React, { useState } from 'react';
import Song from './Song';
import styled from 'styled-components';
import { useSelector, useDispatch } from 'react-redux';
import { removeSong } from '../redux/slices/librarySlice';

const LibraryContainer = styled.div`
  background: linear-gradient(90deg, #fffde7 0%, #fff9c4 100%);
  border-radius: ${({ theme }) => theme.borderRadius};
  padding: 2rem 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 12px rgba(44,62,80,0.08);
`;
const LibraryTitle = styled.h2`
  color: ${({ theme }) => theme.secondary};
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;



const Library = () => {
  const songs = useSelector(state => state.library);
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');

  const handleRemove = (id) => {
    dispatch(removeSong(id));
    setMessage('Canción eliminada');
    setTimeout(() => setMessage(''), 1500);
  };

  return (
    <LibraryContainer>
      <LibraryTitle>Mi Playlist Favorita</LibraryTitle>
      <p>{songs.length}</p>
      {message && (
        <div style={{ color: '#388e3c', background: '#e8f5e9', padding: '0.5rem 1rem', borderRadius: '6px', marginBottom: '1rem', textAlign: 'center' }}>
          {message}
        </div>
      )}
      <div>
        {songs.map(song => (
          <div key={song.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <Song {...song} />
            <button
              style={{ marginLeft: '1rem', background: '#f44336', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.5rem 1rem', cursor: 'pointer' }}
              onClick={() => handleRemove(song.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </LibraryContainer>
  );
};

export default Library;
