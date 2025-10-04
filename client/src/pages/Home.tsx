import { Link } from "wouter";
import { Shield, Users, Clock, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import heroImage from "@assets/generated_images/Hero_security_guards_image_e5b30f30.png";
import guardImage from "@assets/generated_images/Security_guard_service_image_6117f31c.png";
import gunmanImage from "@assets/generated_images/Armed_security_gunman_image_c02365b2.png";
import psoImage from "@assets/generated_images/PSO_personal_security_officer_99b74a80.png";
import client1 from "@assets/generated_images/Client_testimonial_headshot_one_6a176884.png";
import client2 from "@assets/generated_images/Client_testimonial_headshot_two_6868ea52.png";
import client3 from "@assets/generated_images/Client_testimonial_headshot_three_657ccca1.png";

export default function Home() {
  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center" data-testid="section-hero">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Professional security team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 text-white">
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 max-w-3xl leading-tight">
            Professional Security Services in Goa
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl text-white/90 leading-relaxed">
            Trusted protection for businesses, events, and facilities. Available 24/7 with experienced security professionals.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8" data-testid="button-get-quote">
                Get a Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20" data-testid="button-our-services">
                Our Services
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-md px-4 py-3">
              <Clock className="w-6 h-6 text-primary" />
              <span className="font-accent font-medium">24/7 Available</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-md px-4 py-3">
              <Users className="w-6 h-6 text-primary" />
              <span className="font-accent font-medium">500+ Clients Protected</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-md px-4 py-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-accent font-medium">15+ Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">Why Choose Group One Security?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We provide comprehensive security solutions with professionally trained personnel and state-of-the-art technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Trained Professionals</h3>
              <p className="text-muted-foreground leading-relaxed">
                All our security personnel undergo rigorous training and background verification.
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">24/7 Availability</h3>
              <p className="text-muted-foreground leading-relaxed">
                Round-the-clock protection and rapid response to any security concerns.
              </p>
            </Card>

            <Card className="p-8 text-center hover-elevate">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Reliable Service</h3>
              <p className="text-muted-foreground leading-relaxed">
                Proven track record with hundreds of satisfied clients across Goa.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-accent" data-testid="section-services-preview">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive security solutions tailored to your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <ServiceCard
              icon={Shield}
              title="Security Guard"
              description="Professional security guards trained to protect your premises 24/7 with vigilance and expertise."
              image={guardImage}
            />
            <ServiceCard
              icon={Shield}
              title="Armed Security (Gunman)"
              description="Licensed armed security personnel for high-risk environments requiring enhanced protection."
              image={gunmanImage}
            />
            <ServiceCard
              icon={Users}
              title="Personal Security Officer"
              description="Discrete personal protection for VIPs, executives, and high-profile individuals."
              image={psoImage}
            />
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button size="lg" data-testid="button-view-all-services">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Trusted by leading businesses and organizations across Goa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Rajesh Kumar"
              designation="General Manager"
              company="Grand Hotel Goa"
              review="Group One Security has been protecting our hotel for over 3 years. Their professional team and 24/7 vigilance give us complete peace of mind."
              image={client1}
              rating={5}
            />
            <TestimonialCard
              name="Priya Sharma"
              designation="CEO"
              company="TechCorp India"
              review="Exceptional service! Their PSO team is highly professional and discrete. We feel completely secure with Group One handling our executive protection."
              image={client2}
              rating={5}
            />
            <TestimonialCard
              name="Michael D'Souza"
              designation="Event Manager"
              company="Celebrations Goa"
              review="We've used their event security services for numerous high-profile events. Always professional, well-coordinated, and reliable."
              image={client3}
              rating={5}
            />
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-20 md:py-24" data-testid="section-cta">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Ready to Secure Your Business?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
            Contact us today for a free consultation and customized security solution.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-contact-us">
                Contact Us
              </Button>
            </Link>
            <a href="tel:9145560600">
              <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-call-now">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
