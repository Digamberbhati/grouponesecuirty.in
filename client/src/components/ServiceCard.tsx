import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: string;
}

export default function ServiceCard({ icon: Icon, title, description, image }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate group">
      {image && (
        <div className="h-48 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        </div>
      )}
      <div className="p-8">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
          <Icon className="w-8 h-8 text-primary-foreground" />
        </div>
        <h3 className="font-heading font-semibold text-2xl mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">{description}</p>
        <button className="text-primary font-medium hover:underline text-sm" data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          Learn More →
        </button>
      </div>
    </Card>
  );
}
