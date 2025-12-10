import { useState, useEffect } from 'react';
import axios from 'axios';
import Navigation from '../components/Navigation';
export default function Vote({ userId }) {
  const [participants, setParticipants] = useState([]);
  const [msg, setMsg] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [userVote, setUserVote] = useState(null);

  useEffect(() => {
    fetchParticipants();
    checkUserVote();
  }, []);

  const fetchParticipants = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/participants');
      setParticipants(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const checkUserVote = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/user-vote/${userId}`);
      setHasVoted(res.data.hasVoted);
      setUserVote(res.data.vote);
    } catch (err) {
      console.error(err);
    }
  };

  const handleVote = async (participantId) => {
    try {
      const res = await axios.post('http://localhost:5000/api/vote', {
        userId,
        participantId
      });
      setMsg(res.data.message);
      setHasVoted(true);
      setUserVote({ participant_id: participantId });
      fetchParticipants();
    } catch (err) {
      setMsg(err.response?.data?.error || 'Erreur');
    }
  };

  return (
    <><Navigation/>
    <div>
      <h1>Votez pour votre participant</h1>

      {participants.map(p => (
        <div key={p.id} style={{ marginBottom: '10px' }}>
          <span>{p.name} — {p.votes_count} votes</span>
          <button
            onClick={() => handleVote(p.id)}
            disabled={hasVoted} // désactive le bouton si déjà voté
            style={{ marginLeft: '10px' }}
          >
            Voter
          </button>
          {hasVoted && userVote?.participant_id === p.id && <span> ✅ Votre vote</span>}
        </div>
        
      ))}

      {msg && <p>{msg}</p>}
    </div>
    </>
  );
}
