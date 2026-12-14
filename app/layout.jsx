import './globals.css';
import Layout from '../src/components/Layout';
import Providers from './providers';
export const metadata={title:'Kinship — Friendship Manager',description:'Keep your friendships close with thoughtful check-ins.'};
export default function RootLayout({children}){return <html lang="en"><body><Providers><Layout>{children}</Layout></Providers></body></html>}
