import { useState } from 'react'
import { useEffect } from 'react';
import './App.css';

function App() {
    const [tracks, setTracks] = useState([]);


    return (
        <div className="app">
            <div className="app-header">
                <h1>Музыкальная библиотека</h1>
                <p>Список треков из Spotify API</p>
            </div>
            
            <main className="app-main">
            </main>
        </div>
    );
}

export default App;