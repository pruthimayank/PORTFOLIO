import Hero from '../components/HomePage/Hero'
import ExpertiseGrid from '../components/HomePage/ExpertiseGrid'
import About from '../components/HomePage/About'
import RecentWorks from '@/components/HomePage/RecentWorks';

export default function HomePage() {
  return (
    <main className="relative scroll-smooth text-gray-400">
      <Hero />
      <ExpertiseGrid />
      <About />
      <RecentWorks />
    </main>
  );
}