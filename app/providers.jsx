'use client';
import {FriendsProvider} from '../src/context/FriendsContext';
import {Toaster} from 'react-hot-toast';
export default function Providers({children}){return <FriendsProvider>{children}<Toaster position="top-right"/></FriendsProvider>}
