'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import initialFriends from '../data/friends.json';
const FriendsContext = createContext(null);
export function FriendsProvider({ children }) {
 const [friends,setFriends]=useState([]),[loading,setLoading]=useState(true),[timeline,setTimeline]=useState([]);
 useEffect(()=>{try{setTimeline(JSON.parse(localStorage.getItem('kinship-timeline')||'[]'))}catch{setTimeline([])}const timer=setTimeout(()=>{setFriends(initialFriends);setLoading(false)},450);return()=>clearTimeout(timer)},[]);
 useEffect(()=>{if(!loading)localStorage.setItem('kinship-timeline',JSON.stringify(timeline))},[timeline,loading]);
 const addInteraction=(friend,type)=>{const entry={id:crypto.randomUUID(),friendId:friend.id,friendName:friend.name,type,title:`${type} with ${friend.name}`,date:new Date().toISOString()};setTimeline(p=>[entry,...p]);setFriends(p=>p.map(f=>f.id===friend.id?{...f,days_since_contact:0,status:'on-track'}:f))};
 const value=useMemo(()=>({friends,loading,timeline,addInteraction}),[friends,loading,timeline]);return <FriendsContext.Provider value={value}>{children}</FriendsContext.Provider>
}
export const useFriends=()=>useContext(FriendsContext);
