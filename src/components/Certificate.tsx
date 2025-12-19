import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { type Pledge } from '@/lib/pledgeStore';
import { Download, Share2, Heart, Leaf, Award } from 'lucide-react';
import html2canvas from 'html2canvas';

interface CertificateProps {
  pledge: Pledge;
  onClose: () => void;
}

const Certificate = ({ pledge, onClose }: CertificateProps) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const hearts = Array.from({ length: 5 }, (_, i) => i < pledge.loveForPlanet);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: null,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `climate-pledge-${pledge.name.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating certificate:', error);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'I took the Climate Action Pledge!',
      text: `I'm committed to protecting our planet! Join me in taking the Climate Action Pledge. #ClimateAction #CoolEnoughToCare`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      alert('Share text copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            🎉 Congratulations!
          </h2>
          <p className="text-muted-foreground">
            Your pledge has been registered. Here's your certificate!
          </p>
        </div>

        {/* Certificate */}
        <div 
          ref={certificateRef}
          className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 md:p-10 border-4 border-amber-200 shadow-lg mb-6"
        >
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-lg" />

          <div className="text-center">
            {/* Header */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-primary" />
              <span className="text-primary font-bold text-lg">Climate Action Pledge</span>
              <Leaf className="w-8 h-8 text-primary" />
            </div>

            {/* Award icon */}
            <Award className="w-16 h-16 text-accent mx-auto mb-4" />

            {/* Certificate title */}
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Certificate of Commitment
            </h3>

            {/* Name */}
            <p className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'serif' }}>
              {pledge.name}
            </p>

            {/* Statement */}
            <p className="text-xl text-primary font-semibold mb-6">
              "Cool Enough to Care!"
            </p>

            {/* Love for Planet */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">Love for Planet Rating</p>
              <div className="flex items-center justify-center gap-1">
                {hearts.map((filled, index) => (
                  <Heart
                    key={index}
                    className={`w-8 h-8 transition-all ${
                      filled 
                        ? 'text-destructive fill-destructive animate-heart-beat' 
                        : 'text-muted-foreground/30'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Based on {pledge.commitments.length} commitment{pledge.commitments.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Details */}
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mb-6">
              <span>Pledge ID: <strong className="text-foreground">{pledge.id}</strong></span>
              <span>•</span>
              <span>Date: <strong className="text-foreground">{pledge.date}</strong></span>
            </div>

            {/* Signature line */}
            <div className="pt-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                Thank you for joining the global movement for a sustainable future.
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="hero" className="flex-1" onClick={handleDownload}>
            <Download className="w-5 h-5" />
            Download Certificate
          </Button>
          <Button variant="outline" className="flex-1" onClick={handleShare}>
            <Share2 className="w-5 h-5" />
            Share
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
