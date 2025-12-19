import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LiveKPIs from '@/components/LiveKPIs';
import WhyClimateAction from '@/components/WhyClimateAction';
import PledgeForm from '@/components/PledgeForm';
import Certificate from '@/components/Certificate';
import PledgeWall from '@/components/PledgeWall';
import Footer from '@/components/Footer';
import { type Pledge } from '@/lib/pledgeStore';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  const [showCertificate, setShowCertificate] = useState(false);
  const [currentPledge, setCurrentPledge] = useState<Pledge | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePledgeSubmit = (pledge: Pledge) => {
    setCurrentPledge(pledge);
    setShowCertificate(true);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleCloseCertificate = () => {
    setShowCertificate(false);
    // Scroll to pledge wall after closing
    setTimeout(() => {
      document.getElementById('pledge-wall')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <>
      <Helmet>
        <title>Climate Action Pledge | Join the Movement for a Greener Future</title>
        <meta name="description" content="Take your climate action pledge today! Join thousands of individuals committed to protecting our planet through sustainable actions. Get your personalized certificate." />
        <meta name="keywords" content="climate action, climate pledge, sustainability, environment, green future, eco-friendly" />
        <meta property="og:title" content="Climate Action Pledge | Join the Movement" />
        <meta property="og:description" content="Take your climate action pledge and join the global movement for a sustainable future." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <LiveKPIs refreshTrigger={refreshTrigger} />
          <WhyClimateAction />
          <PledgeForm onPledgeSubmit={handlePledgeSubmit} />
          <PledgeWall refreshTrigger={refreshTrigger} />
        </main>
        <Footer />

        {showCertificate && currentPledge && (
          <Certificate pledge={currentPledge} onClose={handleCloseCertificate} />
        )}
      </div>
    </>
  );
};

export default Index;
