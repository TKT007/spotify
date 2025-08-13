import { TestimonialCard } from "@/components/TestimonialCard";
import { FeatureCard } from "@/components/FeatureCard";
import { ProcessStep } from "@/components/ProcessStep";
import { Button } from "@/components/ui/button";
import { DollarSign, Clock, Headphones, Music, CheckCircle, MousePointer, UserPlus, Target } from "lucide-react";
import spotifyLogo from "@/assets/spotify-logo.png";
const Index = () => {
  return <div className="min-h-screen bg-gradient-to-br from-background to-background/80">
      {/* Header */}
      

      {/* Hero Section */}
      <section className="container mx-auto px-4 text-center py-16">
        <img 
          src="/lovable-uploads/a596c83b-89ec-4c72-9ac0-95f19aced82f.png" 
          alt="Spotify Logo" 
          className="w-16 h-16 mx-auto mb-6"
        />
        
        <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-8">
          Now Hiring
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Get Paid to Listen to Spotify
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Earn $36/hour reviewing new albums and playlists from artists like Taylor Swift and Sabrina Carpenter.
        </p>
        
        <Button 
          size="lg" 
          className="bg-accent hover:bg-accent/90 text-white px-8 py-4 text-lg font-semibold rounded-xl"
          onClick={() => window.open('https://rewarduplevel.com/aff_c?offer_id=1970&aff_id=25677', '_blank')}
        >
          Apply →
        </Button>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Why Become a Spotify Reviewer?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard icon={DollarSign} title="Competitive Pay" description="Earn $36/hour reviewing music" />
          <FeatureCard icon={Clock} title="Flexible Hours" description="Work on your schedule" />
          <FeatureCard icon={Headphones} title="Early Access" description="Listen to tracks before release" />
          <FeatureCard icon={Music} title="Music Discovery" description="Find tomorrow's hits today" />
        </div>
      </section>

      {/* What You'll Do Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-card border border-border rounded-2xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-accent text-center mb-8">
            What You'll Do
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-white">Listen and rate Spotify content</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-white">Provide feedback on new album releases</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-white">Identify playlist recommendations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          How to Apply
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Three simple steps to start your journey
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <ProcessStep icon={MousePointer} title="Click 'Apply'" description="Start your Spotify reviewer journey" step={1} />
          <ProcessStep icon={UserPlus} title="Create Profile" description="Share basic details about yourself - takes less than 2 minutes" step={2} />
          <ProcessStep icon={Target} title="Get Matched" description="Receive personalized job options" step={3} />
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Start Your Dream Job?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join our team of music reviewers and turn your love for streaming into a rewarding career.
        </p>
        
        <Button 
          size="lg" 
          className="bg-accent hover:bg-accent/90 text-white px-8 py-4 text-lg font-semibold rounded-xl mb-8"
          onClick={() => window.open('https://rewarduplevel.com/aff_c?offer_id=1970&aff_id=25677', '_blank')}
        >
          Apply
        </Button>
        
        <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
          <strong>Important:</strong> Spotify Reviewer positions are exclusively available for US citizens. 
          UK, Canadian, and Australian residents can claim $750/£750 towards spotify premium by clicking the Apply button.
        </p>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center border-t border-border">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img src={spotifyLogo} alt="Spotify Logo" className="w-8 h-8" />
          <span className="text-muted-foreground text-sm">
            Spotify music reviewer program 2025
          </span>
        </div>
      </footer>
    </div>;
};
export default Index;