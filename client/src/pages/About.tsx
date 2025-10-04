import { Shield, Target, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import teamImage from "@assets/generated_images/Security_team_group_photo_5f863aba.png";

export default function About() {
  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-about-intro">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">About Group One Security</h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Since 2008, Group One Security has been Goa's trusted partner in comprehensive security solutions. We specialize in providing professional security services to businesses, events, and high-profile individuals.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our team of over 500 trained security professionals operates across Goa, delivering unmatched protection and peace of mind to our clients. We combine traditional security expertise with modern technology to ensure the highest standards of safety.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From armed security guards to personal protection officers, housekeeping services to event security, we offer a complete range of solutions tailored to your specific needs.
              </p>
            </div>
            <div className="rounded-md overflow-hidden shadow-lg">
              <img src={teamImage} alt="Group One Security Team" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-accent" data-testid="section-mission-vision">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8 hover-elevate">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-heading font-bold text-3xl mb-4 text-foreground">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To provide world-class security services that protect our clients' assets, people, and reputation. We strive to be the most trusted security partner in Goa by delivering professional, reliable, and innovative security solutions.
              </p>
            </Card>

            <Card className="p-8 hover-elevate">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-heading font-bold text-3xl mb-4 text-foreground">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                To be recognized as the leading security services provider in India, setting new standards in professional security through continuous training, technology adoption, and unwavering commitment to excellence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="section-values">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              These principles guide everything we do at Group One Security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Integrity</h3>
              <p className="text-muted-foreground leading-relaxed">
                We operate with complete honesty and transparency in all our dealings, building trust through ethical practices.
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Excellence</h3>
              <p className="text-muted-foreground leading-relaxed">
                We pursue the highest standards in training, service delivery, and customer satisfaction without compromise.
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Reliability</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our clients count on us for consistent, dependable service that never wavers, day or night.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
