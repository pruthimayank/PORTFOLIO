import Hero from '../components/HomePage/Hero'
import ExpertiseGrid from '../components/HomePage/ExpertiseGrid'
import About from '../components/HomePage/About'
import Work from '@/components/HomePage/Work';
import Services from '@/components/HomePage/Services';
import RecentThoughts from '@/components/HomePage/RecentThoughts';
import Connect from '@/components/HomePage/Connect';

export default function HomePage() {
  return (
    <main className="relative scroll-smooth text-gray-400">
      <Hero />
      <ExpertiseGrid />
      <About />
      <Work />
      <Services />
      <RecentThoughts />
      <Connect />
    </main>
  );
}