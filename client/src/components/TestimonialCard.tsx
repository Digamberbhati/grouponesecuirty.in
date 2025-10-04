import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface TestimonialCardProps {
  name: string;
  designation: string;
  company: string;
  review: string;
  image: string;
  rating?: number;
}

export default function TestimonialCard({ name, designation, company, review, image, rating = 5 }: TestimonialCardProps) {
  return (
    <Card className="bg-accent p-8 h-full flex flex-col">
      <div className="flex items-start gap-4 mb-6">
        <Avatar className="w-20 h-20 border-4 border-primary">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="bg-primary text-primary-foreground font-heading text-xl">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-semibold text-lg text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{designation}</p>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
      
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-border'}`}
          />
        ))}
      </div>

      <p className="text-foreground leading-relaxed italic flex-1">"{review}"</p>
    </Card>
  );
}
