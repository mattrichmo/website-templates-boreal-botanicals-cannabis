import Hero from '@/components/Pages/Home/Hero';
import Manifesto from '@/components/Pages/Home/Manifesto';
import FreshProvisions from '@/components/Pages/Home/FreshProvisions';
import NewReleases from '@/components/Pages/Home/NewReleases';
import Outpost from '@/components/Pages/Home/Outpost';
import Newsletter from '@/components/Pages/Home/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <FreshProvisions />
      <NewReleases />
      <Outpost />
      <Newsletter />
    </>
  );
}
