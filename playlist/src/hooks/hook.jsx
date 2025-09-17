import { useEffect } from "react";

useEffect(() => {
    async function fetchData() {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json('https://kitek.ktkv.dev/songs.json');
            setTracks(data);
        } catch (err) {
            console.error(err.message);
        }        
    }

    fetchData();
}, []);