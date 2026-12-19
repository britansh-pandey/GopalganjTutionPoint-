import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';

export default function HomePage({ onRequestCallback }) {
  const navigate = useNavigate();

  return (
    <>
      <Hero
        onBookDemo={() => navigate('/book-demo')}
        onRequestCallback={onRequestCallback}
      />
      <StatsBar />
    </>
  );
}
