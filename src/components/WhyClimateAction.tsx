import { Leaf, Users, Globe, Heart } from 'lucide-react';

const WhyClimateAction = () => {
  const reasons = [
    {
      icon: Leaf,
      title: 'Individual Responsibility',
      description: 'Every small action creates ripples of change. Your choices in daily life—from reducing plastic to saving energy—directly impact our planet\'s health.'
    },
    {
      icon: Users,
      title: 'Collective Movement',
      description: 'When millions of individuals act together, we become an unstoppable force for change. Your pledge joins a global community committed to sustainability.'
    },
    {
      icon: Globe,
      title: 'Long-term Impact',
      description: 'The actions we take today shape the world our children will inherit. Building sustainable habits now ensures a livable planet for future generations.'
    },
    {
      icon: Heart,
      title: 'Cool Enough to Care',
      description: 'Caring for the environment isn\'t just responsible—it\'s inspiring. Show the world that being eco-conscious is the coolest thing you can do.'
    }
  ];

  return (
    <section id="why-action" className="py-24 bg-background">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            Why It Matters
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Why Take Climate Action?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Climate change is the defining challenge of our time. But together, through individual actions 
            that create collective impact, we can build a sustainable future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={reason.title}
              className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-6 shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                  <reason.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <blockquote className="relative p-8 md:p-12 rounded-3xl gradient-hero text-center">
            <div className="absolute top-4 left-8 text-6xl text-primary-foreground/20 font-serif">"</div>
            <p className="text-xl md:text-2xl text-primary-foreground font-medium leading-relaxed mb-6">
              The greatest threat to our planet is the belief that someone else will save it. 
              Be the change you wish to see in the world.
            </p>
            <footer className="text-primary-foreground/80">
              — Join the movement, one pledge at a time
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default WhyClimateAction;
