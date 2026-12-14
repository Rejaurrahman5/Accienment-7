import Link from 'next/link';
export default function NotFound(){return <section className="not-found"><span>404</span><h1>Page not found</h1><p>The page you are looking for may have moved or does not exist.</p><Link href="/" className="button primary">Back home</Link></section>}
