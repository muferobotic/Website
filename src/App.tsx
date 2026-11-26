import { useEffect, useState } from 'react';
import { Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatWeDo } from './components/WhatWeDo';
import { EventsSection } from './components/EventsSection';
import { TeamSection } from './components/TeamSection';
import { JoinSection } from './components/JoinSection';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Lang>('tr');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#070D19] text-[#F1F5F9]">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <WhatWeDo lang={lang} />
        <EventsSection lang={lang} />
        <TeamSection lang={lang} />
        <JoinSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default App;
