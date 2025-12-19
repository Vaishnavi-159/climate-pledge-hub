import { useEffect, useState } from 'react';
import { getStats, type PledgeStats } from '@/lib/pledgeStore';
import { Users, GraduationCap, Briefcase, Building2, Target } from 'lucide-react';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

interface LiveKPIsProps {
  refreshTrigger?: number;
}

const LiveKPIs = ({ refreshTrigger }: LiveKPIsProps) => {
  const [stats, setStats] = useState<PledgeStats>({ total: 0, students: 0, professionals: 0, others: 0, target: 1000000 });

  useEffect(() => {
    setStats(getStats());
  }, [refreshTrigger]);

  const progressPercentage = Math.min((stats.total / stats.target) * 100, 100);

  const kpiCards = [
    {
      icon: Target,
      label: 'Target Pledges',
      value: stats.target,
      color: 'from-primary to-primary-light',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary'
    },
    {
      icon: Users,
      label: 'Total Pledges',
      value: stats.total,
      color: 'from-accent to-accent-light',
      iconBg: 'bg-accent/10',
      iconColor: 'text-accent',
      highlight: true
    },
    {
      icon: GraduationCap,
      label: 'Students',
      value: stats.students,
      color: 'from-secondary to-secondary-light',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary'
    },
    {
      icon: Briefcase,
      label: 'Professionals',
      value: stats.professionals,
      color: 'from-earth to-earth',
      iconBg: 'bg-earth/10',
      iconColor: 'text-earth'
    },
    {
      icon: Building2,
      label: 'Workshops & Others',
      value: stats.others,
      color: 'from-muted-foreground to-muted-foreground',
      iconBg: 'bg-muted',
      iconColor: 'text-muted-foreground'
    }
  ];

  return (
    <section id="live-kpis" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Collective Impact
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Watch our community grow in real-time as more people join the climate action movement.
          </p>
        </div>

        {/* Progress bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress towards target</span>
            <span className="font-semibold text-primary">{progressPercentage.toFixed(4)}%</span>
          </div>
          <div className="h-4 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full gradient-hero rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${Math.max(progressPercentage, 0.5)}%` }}
            />
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {kpiCards.map((kpi, index) => (
            <div 
              key={kpi.label}
              className={`relative overflow-hidden rounded-2xl p-6 bg-card shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${kpi.highlight ? 'ring-2 ring-accent/30' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.color}`} />
              
              <div className={`w-12 h-12 rounded-xl ${kpi.iconBg} flex items-center justify-center mb-4`}>
                <kpi.icon className={`w-6 h-6 ${kpi.iconColor}`} />
              </div>
              
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                <AnimatedCounter end={kpi.value} duration={2000 + index * 200} />
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveKPIs;
