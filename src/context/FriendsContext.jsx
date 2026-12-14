import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import initialFriends from '../data/friends.json';
const FriendsContext = createContext(null);
export function FriendsProvider({ children }) {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeline, setTimeline] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kinship-timeline') || '[]'); } catch { return []; }
  });
  useEffect(() => { const timer = setTimeout(() => { setFriends(initialFriends); setLoading(false); }, 550); return () => clearTimeout(timer); }, []);
  useEffect(() => { localStorage.setItem('kinship-timeline', JSON.stringify(timeline)); }, [timeline]);
  const addInteraction = (friend, type) => {
    const entry = { id: crypto.randomUUID(), friendId: friend.id, friendName: friend.name, type, title: `${type} with ${friend.name}`, date: new Date().toISOString() };
    setTimeline(prev => [entry, ...prev]);
    setFriends(prev => prev.map(f => f.id === friend.id ? { ...f, days_since_contact: 0, status: 'on-track' } : f));
    return entry;
  };
  const value = useMemo(() => ({ friends, loading, timeline, addInteraction }), [friends, loading, timeline]);
  return <FriendsContext.Provider value={value}>{children}</FriendsContext.Provider>;
}
export const useFriends = () => useContext(FriendsContext);
