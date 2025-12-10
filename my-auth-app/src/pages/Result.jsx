import { useState, useEffect } from 'react';
import axios from 'axios';
import Navigation from '../components/Navigation';
export default function Result() {
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/participants');
        setParticipants(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchResults();
    const interval = setInterval(fetchResults, 5000); // actualisation toutes les 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <Navigation/>
    <div>
      <h1>Résultats du vote</h1>
      {participants.map(p => (
        <div key={p.id}>
          {p.name} — {p.votes_count} votes
        </div>
      ))}
    </div>
    </>
  );
}
