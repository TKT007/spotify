import { LucideIcon } from "lucide-react";

interface ProcessStepProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step: number;
}

export const ProcessStep = ({ icon: Icon, title, description, step }: ProcessStepProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 text-center relative">
      <div className="absolute -top-3 -left-3 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
        <span className="text-white font-bold text-sm">{step}</span>
      </div>
      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
};