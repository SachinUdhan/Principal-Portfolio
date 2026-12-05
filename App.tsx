import { useEffect } from 'react';
import { applyThemeVariables, themeConfig } from './config/theme';
import { portfolioContent } from './data/portfolioContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { QualificationsSection } from './components/QualificationsSection';
import { JourneySection } from './components/JourneySection';
import { PhilosophySection } from './components/PhilosophySection';
import { AchievementsSection } from './components/AchievementsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { GallerySection } from './components/GallerySection';
import { MessageVisionSection } from './components/MessageVisionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  useEffect(() => {
    applyThemeVariables(themeConfig);
    document.title = `${portfolioContent.hero.principalName} — ${portfolioContent.hero.designation} | ${portfolioContent.hero.schoolName}`;
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-ivory)] text-[var(--color-charcoal)]">
      <Navbar
        principalName={portfolioContent.hero.principalName}
        schoolName={portfolioContent.hero.schoolName}
        items={portfolioContent.navigation}
      />

      <main id="main-content">
        <HeroSection data={portfolioContent.hero} />
        <AboutSection data={portfolioContent.about} />
        <QualificationsSection data={portfolioContent.qualifications} />
        <JourneySection data={portfolioContent.journey} />
        <PhilosophySection data={portfolioContent.philosophy} />
        <AchievementsSection data={portfolioContent.achievements} />
        <LeadershipSection data={portfolioContent.leadership} />
        <GallerySection data={portfolioContent.gallery} />
        <MessageVisionSection data={portfolioContent.messageVision} />
        <ContactSection data={portfolioContent.contact} />
      </main>

      <Footer
        hero={portfolioContent.hero}
        navigation={portfolioContent.navigation}
        footer={portfolioContent.footer}
        emailAddress={portfolioContent.contact.details.professionalEmailAddress}
        emailLabel={portfolioContent.contact.details.professionalEmail}
      />
    </div>
  );
}

export default App;
