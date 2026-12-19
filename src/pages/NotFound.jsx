import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
      <h1 className="text-6xl font-black">404</h1>
      <p className="text-neutral-500 text-sm">The page you are looking for does not exist.</p>
      <Link to="/"><Button>Back to Home</Button></Link>
    </div>
  );
}