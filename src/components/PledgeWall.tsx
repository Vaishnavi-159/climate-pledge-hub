import { useEffect, useState } from 'react';
import { getPledges, type Pledge } from '@/lib/pledgeStore';
import { Heart, MapPin, Calendar, User } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface PledgeWallProps {
  refreshTrigger?: number;
}

const PledgeWall = ({ refreshTrigger }: PledgeWallProps) => {
  const [pledges, setPledges] = useState<Pledge[]>([]);

  useEffect(() => {
    setPledges(getPledges());
  }, [refreshTrigger]);

  const getProfileLabel = (type: string) => {
    switch (type) {
      case 'student': return 'Student';
      case 'professional': return 'Professional';
      case 'other': return 'Workshop/Other';
      default: return type;
    }
  };

  const getProfileColor = (type: string) => {
    switch (type) {
      case 'student': return 'bg-secondary/20 text-secondary';
      case 'professional': return 'bg-earth/20 text-earth';
      case 'other': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const renderHearts = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Heart
        key={i}
        className={`w-4 h-4 ${
          i < count 
            ? 'text-destructive fill-destructive' 
            : 'text-muted-foreground/30'
        }`}
      />
    ));
  };

  return (
    <section id="pledge-wall" className="py-24 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6">
            Community
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Public Pledge Wall
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the climate champions who have already taken the pledge. Join them in making a difference!
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card shadow-md">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold text-foreground">Pledge ID</TableHead>
                <TableHead className="font-semibold text-foreground">Name</TableHead>
                <TableHead className="font-semibold text-foreground">Date</TableHead>
                <TableHead className="font-semibold text-foreground">State</TableHead>
                <TableHead className="font-semibold text-foreground">Profile</TableHead>
                <TableHead className="font-semibold text-foreground text-center">Love for Planet</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pledges.map((pledge, index) => (
                <TableRow 
                  key={pledge.id}
                  className="hover:bg-muted/30 transition-colors"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <TableCell className="font-mono text-sm text-primary font-semibold">
                    {pledge.id}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {pledge.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(pledge.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {pledge.state}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getProfileColor(pledge.profileType)}`}>
                      {getProfileLabel(pledge.profileType)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-0.5">
                      {renderHearts(pledge.loveForPlanet)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {pledges.map((pledge, index) => (
            <div 
              key={pledge.id}
              className="bg-card rounded-xl p-5 border border-border shadow-sm"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-mono text-primary font-semibold bg-primary/10 px-2 py-1 rounded">
                    {pledge.id}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mt-2">{pledge.name}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getProfileColor(pledge.profileType)}`}>
                  {getProfileLabel(pledge.profileType)}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(pledge.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>{pledge.state}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-sm text-muted-foreground">Love for Planet</span>
                <div className="flex items-center gap-0.5">
                  {renderHearts(pledge.loveForPlanet)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {pledges.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <User className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No pledges yet. Be the first to take action!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PledgeWall;
