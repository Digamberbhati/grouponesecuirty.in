import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-contact">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get in touch with us for a free consultation. Our team is ready to discuss your security needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-heading font-bold text-3xl mb-8 text-foreground">Send Us a Message</h2>
              <ContactForm />
            </div>

            <div>
              <h2 className="font-heading font-bold text-3xl mb-8 text-foreground">Contact Information</h2>
              
              <div className="space-y-6 mb-8">
                <Card className="p-6 flex items-start gap-4 hover-elevate">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Phone Numbers</h3>
                    <a href="tel:9145560600" className="text-muted-foreground hover:text-foreground block" data-testid="contact-phone-1">
                      +91 9145560600
                    </a>
                    <a href="tel:7775000240" className="text-muted-foreground hover:text-foreground block" data-testid="contact-phone-2">
                      +91 7775000240
                    </a>
                  </div>
                </Card>

                <Card className="p-6 flex items-start gap-4 hover-elevate">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email Address</h3>
                    <a href="mailto:info@grouponesecurity.com" className="text-muted-foreground hover:text-foreground" data-testid="contact-email">
                      info@grouponesecurity.com
                    </a>
                  </div>
                </Card>

                <Card className="p-6 flex items-start gap-4 hover-elevate">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Office Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      3rd Floor, Gera's Imperium Grand, 302,<br />
                      Patto Centre, Panaji,<br />
                      Goa 403001, India
                    </p>
                  </div>
                </Card>

                <Card className="p-6 flex items-start gap-4 hover-elevate">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                    <p className="text-muted-foreground">Available 24/7 for emergencies</p>
                    <p className="text-muted-foreground">Office: Mon-Sat, 9:00 AM - 6:00 PM</p>
                  </div>
                </Card>
              </div>

              <div className="rounded-md overflow-hidden shadow-md h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3845.5!2d73.8267!3d15.4909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDI5JzI3LjIiTiA3M8KwNDknMzYuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Group One Security Office Location"
                  data-testid="map-embed"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
