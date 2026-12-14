import { Link } from 'react-router-dom';
export default function NotFound(){return <div className="not-found"><span>404</span><h1>Looks like this page wandered off.</h1><p>Let's get you back to the people who matter.</p><Link to="/" className="button primary">Back to home</Link></div>}
