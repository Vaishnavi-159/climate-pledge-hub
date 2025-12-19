import { Leaf, Heart, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container px-4">
        {/* Privacy Notice - Prominent */}
        <div className="max-w-3xl mx-auto mb-12 p-6 rounded-2xl bg-background/10 border border-background/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-background mb-2">Privacy Commitment</h3>
              <p className="text-background/80 leading-relaxed">
                Mobile Number and Email are required for validation but <strong>never shown publicly</strong>. 
                Data is used only for verification and engagement. We are committed to protecting your privacy 
                and will never share your personal information with third parties.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Climate Pledge</span>
            </div>
            <p className="text-background/70 leading-relaxed">
              Join the global movement for a sustainable future. Every pledge counts, 
              every action matters.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#why-action" className="hover:text-background transition-colors">
                  Why Climate Action?
                </a>
              </li>
              <li>
                <a href="#pledge-form" className="hover:text-background transition-colors">
                  Take the Pledge
                </a>
              </li>
              <li>
                <a href="#pledge-wall" className="hover:text-background transition-colors">
                  Pledge Wall
                </a>
              </li>
              <li>
                <a href="#live-kpis" className="hover:text-background transition-colors">
                  Our Impact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Get in Touch</h4>
            <p className="text-background/70 mb-4">
              Have questions about the pledge or want to organize a workshop?
            </p>
            <a 
              href="mailto:contact@climatepledge.org" 
              className="inline-block px-4 py-2 rounded-lg bg-primary/20 text-background hover:bg-primary/30 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
