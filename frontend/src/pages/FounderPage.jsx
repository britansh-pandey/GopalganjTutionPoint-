import { useNavigate } from 'react-router-dom';
import FounderSection from '../components/FounderSection';

export default function FounderPage() {
  const navigate = useNavigate();

  return <FounderSection onBookDemo={() => navigate('/book-demo')} />;
}
