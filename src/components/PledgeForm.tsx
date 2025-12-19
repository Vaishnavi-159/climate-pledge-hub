import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { addPledge, commitmentThemes, indianStates, type Pledge } from '@/lib/pledgeStore';
import { useToast } from '@/hooks/use-toast';
import { Send, ShieldCheck } from 'lucide-react';

interface PledgeFormProps {
  onPledgeSubmit: (pledge: Pledge) => void;
}

const PledgeForm = ({ onPledgeSubmit }: PledgeFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    state: '',
    profileType: '' as 'student' | 'professional' | 'other' | '',
    commitments: [] as string[]
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.profileType) {
      newErrors.profileType = 'Please select your profile type';
    }
    
    if (formData.commitments.length === 0) {
      newErrors.commitments = 'Please select at least one commitment';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Please fix the errors",
        description: "Some required fields are missing or invalid.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const pledge = addPledge({
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      state: formData.state || 'Not specified',
      profileType: formData.profileType as 'student' | 'professional' | 'other',
      commitments: formData.commitments
    });

    toast({
      title: "🎉 Congratulations!",
      description: "Your climate pledge has been registered successfully!",
    });

    onPledgeSubmit(pledge);
    setIsSubmitting(false);
  };

  const handleCommitmentChange = (commitmentId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      commitments: checked 
        ? [...prev.commitments, commitmentId]
        : prev.commitments.filter(id => id !== commitmentId)
    }));
    if (errors.commitments) {
      setErrors(prev => ({ ...prev, commitments: '' }));
    }
  };

  return (
    <section id="pledge-form" className="py-24 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
              Make Your Commitment
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Take the Pledge
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out the form below to join thousands of climate champions and receive your personalized certificate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-3xl p-8 md:p-10 shadow-lg border border-border/50">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                  }}
                  className={errors.name ? 'border-destructive' : ''}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                  }}
                  className={errors.email ? 'border-destructive' : ''}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>

              {/* Mobile */}
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-foreground font-medium">
                  Mobile Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={formData.mobile}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setFormData(prev => ({ ...prev, mobile: value }));
                    if (errors.mobile) setErrors(prev => ({ ...prev, mobile: '' }));
                  }}
                  className={errors.mobile ? 'border-destructive' : ''}
                />
                {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
              </div>

              {/* State */}
              <div className="space-y-2">
                <Label htmlFor="state" className="text-foreground font-medium">
                  State
                </Label>
                <Select
                  value={formData.state}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, state: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your state" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Profile Type */}
              <div className="space-y-2 md:col-span-2">
                <Label className="text-foreground font-medium">
                  Profile Type <span className="text-destructive">*</span>
                </Label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { value: 'student', label: 'Student', icon: '🎓' },
                    { value: 'professional', label: 'Working Professional', icon: '💼' },
                    { value: 'other', label: 'Workshop / Other', icon: '🏢' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, profileType: type.value as 'student' | 'professional' | 'other' }));
                        if (errors.profileType) setErrors(prev => ({ ...prev, profileType: '' }));
                      }}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 transition-all duration-200 ${
                        formData.profileType === type.value
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span>{type.icon}</span>
                      <span className="font-medium">{type.label}</span>
                    </button>
                  ))}
                </div>
                {errors.profileType && <p className="text-sm text-destructive">{errors.profileType}</p>}
              </div>
            </div>

            {/* Commitment Themes */}
            <div className="space-y-4 mb-8">
              <Label className="text-foreground font-medium text-lg">
                Your Climate Commitments <span className="text-destructive">*</span>
              </Label>
              <p className="text-sm text-muted-foreground">
                Select all the actions you commit to taking for a sustainable future.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {commitmentThemes.map((theme) => (
                  <label
                    key={theme.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      formData.commitments.includes(theme.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <Checkbox
                      checked={formData.commitments.includes(theme.id)}
                      onCheckedChange={(checked) => handleCommitmentChange(theme.id, checked as boolean)}
                      className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <span className="text-xl">{theme.icon}</span>
                    <span className="font-medium text-foreground">{theme.label}</span>
                  </label>
                ))}
              </div>
              {errors.commitments && <p className="text-sm text-destructive">{errors.commitments}</p>}
            </div>

            {/* Privacy Note */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border mb-8">
              <ShieldCheck className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Privacy Notice:</strong> Mobile Number and Email are required for validation but never shown publicly. Data is used only for verification and engagement.
              </p>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              variant="hero" 
              size="xl" 
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Submit My Pledge
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PledgeForm;
