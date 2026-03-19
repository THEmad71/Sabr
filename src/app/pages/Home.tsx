import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ImpactStats } from '../components/ImpactStats';
import { CampaignProgress } from '../components/CampaignProgress';
import { TransparencyDashboard } from '../components/TransparencyDashboard';
import { EventsSection } from '../components/EventsSection';
import { IslamicQuotes } from '../components/IslamicQuotes';
import { ExpenseReports } from '../components/ExpenseReports';
import { VolunteerSection } from '../components/VolunteerSection';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <HeroSection />
        <ImpactStats />
        <CampaignProgress />
        <TransparencyDashboard />
        <EventsSection />
        <IslamicQuotes />
        <ExpenseReports />
        <VolunteerSection />
      </main>
      <Footer />
    </div>
  );
}