import { Shield, User, Sparkles, Users as UsersIcon, Target } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import guardImage from "@assets/generated_images/Security_guard_service_image_6117f31c.png";
import gunmanImage from "@assets/generated_images/Armed_security_gunman_image_c02365b2.png";
import psoImage from "@assets/generated_images/PSO_personal_security_officer_99b74a80.png";
import housekeepingImage from "@assets/generated_images/Housekeeping_service_staff_image_3cf7fb60.png";
import bouncersImage from "@assets/generated_images/Event_bouncers_security_team_a7a08712.png";

export default function Services() {
  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-services-header">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">Our Security Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive security solutions designed to protect what matters most to you. Professional, reliable, and available 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Shield}
              title="Security Guard Services"
              description="Our professionally trained security guards provide round-the-clock protection for residential complexes, commercial buildings, and industrial facilities. Equipped with latest surveillance technology and trained in emergency response protocols."
              image={guardImage}
            />

            <ServiceCard
              icon={Target}
              title="Armed Security (Gunman)"
              description="Licensed and highly trained armed security personnel for high-risk environments. Our gunmen undergo rigorous firearms training and are certified to handle sensitive security situations with utmost professionalism."
              image={gunmanImage}
            />

            <ServiceCard
              icon={User}
              title="Personal Security Officer (PSO)"
              description="Discrete and professional personal protection for VIPs, executives, celebrities, and high-profile individuals. Our PSOs are trained in threat assessment, close protection, and emergency evacuation procedures."
              image={psoImage}
            />

            <ServiceCard
              icon={Sparkles}
              title="Housekeeping Services"
              description="Professional housekeeping staff trained to maintain cleanliness and hygiene in corporate offices, hotels, and residential complexes. Our team ensures your premises remain pristine and welcoming at all times."
              image={housekeepingImage}
            />

            <ServiceCard
              icon={UsersIcon}
              title="Bouncers for Events"
              description="Experienced event security teams for weddings, corporate events, concerts, and private parties. Our bouncers ensure smooth crowd management, access control, and safety throughout your event."
              image={bouncersImage}
            />

            <div className="bg-primary text-primary-foreground p-8 rounded-md flex flex-col justify-center">
              <h3 className="font-heading font-bold text-3xl mb-4">Custom Security Solutions</h3>
              <p className="text-primary-foreground/90 leading-relaxed mb-6">
                Need a specialized security solution? We work with you to create custom security packages tailored to your unique requirements.
              </p>
              <button className="text-primary-foreground font-medium hover:underline text-sm" data-testid="button-contact-custom">
                Contact Us for Custom Solutions →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-accent" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-foreground">Why Choose Our Services?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Security Professionals</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">15+</div>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">1000+</div>
              <p className="text-muted-foreground">Satisfied Clients</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">Available Support</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Licensed & Verified</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold text-primary mb-2">ISO</div>
              <p className="text-muted-foreground">Certified Services</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
