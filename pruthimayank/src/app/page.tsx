import Hero from '../components/HomePage/Hero'
import ExpertiseGrid from '../components/HomePage/ExpertiseGrid'
import About from '../components/HomePage/About'
import RecentThoughts from '@/components/HomePage/RecentThoughts';
import Work from '@/components/HomePage/Work';

export default function HomePage() {
  return (
    <main className="relative scroll-smooth text-gray-400">
      <Hero />
      <ExpertiseGrid />
      <About />
      <Work />
      <RecentThoughts />
    </main>
  );
}