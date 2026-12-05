import { Hero } from '@/features/home/components/Hero';
import { SearchBar } from '@/features/search/components/SearchBar';
import { DestinationsSection } from '@/features/destinations/components/DestinationsSection';
import { HotelsSection } from '@/features/hotels/components/HotelsSection';
import { ExperiencesSection } from '@/features/experiences/components/ExperiencesSection';
import { PromoSection } from '@/features/home/components/PromoSection';
import { Footer } from '@/components/shared/layout/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <section className="relative">
        <Hero />
        <div className="relative z-20 mx-auto -mt-40 max-w-5xl px-6">
          <SearchBar />
        </div>
      </section>

      <DestinationsSection />
      <HotelsSection />
      <ExperiencesSection />
      <PromoSection />
      <Footer />
    </main>
  );
}
