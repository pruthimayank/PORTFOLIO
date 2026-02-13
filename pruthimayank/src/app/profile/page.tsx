import About from '@/components/HomePage/About'
import Services from '@/components/HomePage/Services'
import Experience from '@/components/ProfilePage/Experience'
import Freelance from '@/components/ProfilePage/Freelance'
import Testimonials from '@/components/ProfilePage/Testimonials'

export default function ProfilePage() {
  return (
    <main className="relative scroll-smooth text-gray-400">
        <section className='-mt-5'>
          <About />
        </section>
        <section className='mt-8'>
          <Services />
        </section>
        <Experience />
        <Freelance />
        <Testimonials />
      </main>
  );
}
