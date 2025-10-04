import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-[hsl(0,0%,15%)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">About Group One</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Leading security services provider in Goa, offering comprehensive protection solutions for businesses and events since 2008.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-md bg-white/10 hover-elevate active-elevate-2 flex items-center justify-center" data-testid="link-facebook">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-white/10 hover-elevate active-elevate-2 flex items-center justify-center" data-testid="link-instagram">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-white/10 hover-elevate active-elevate-2 flex items-center justify-center" data-testid="link-linkedin">
                <SiLinkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-md bg-white/10 hover-elevate active-elevate-2 flex items-center justify-center" data-testid="link-twitter">
                <SiX className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" data-testid="footer-link-home"><span className="text-white/70 hover:text-white transition-colors text-sm">Home</span></Link></li>
              <li><Link href="/about" data-testid="footer-link-about"><span className="text-white/70 hover:text-white transition-colors text-sm">About Us</span></Link></li>
              <li><Link href="/services" data-testid="footer-link-services"><span className="text-white/70 hover:text-white transition-colors text-sm">Services</span></Link></li>
              <li><Link href="/gallery" data-testid="footer-link-gallery"><span className="text-white/70 hover:text-white transition-colors text-sm">Gallery</span></Link></li>
              <li><Link href="/testimonials" data-testid="footer-link-testimonials"><span className="text-white/70 hover:text-white transition-colors text-sm">Testimonials</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-white/70 text-sm">Security Guard Services</li>
              <li className="text-white/70 text-sm">Armed Security (Gunman)</li>
              <li className="text-white/70 text-sm">Personal Security Officer</li>
              <li className="text-white/70 text-sm">Housekeeping Services</li>
              <li className="text-white/70 text-sm">Event Bouncers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <a href="tel:9145560600" className="text-white/70 hover:text-white transition-colors block" data-testid="footer-phone-1">9145560600</a>
                  <a href="tel:7775000240" className="text-white/70 hover:text-white transition-colors block" data-testid="footer-phone-2">7775000240</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:info@grouponesecurity.com" className="text-white/70 hover:text-white transition-colors text-sm" data-testid="footer-email">
                  info@grouponesecurity.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-white/70 text-sm leading-relaxed">
                  3rd Floor, Gera's Imperium Grand, 302, Patto Centre, Panaji, Goa 403001
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 text-sm">© 2024 Group One Security. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/policies" data-testid="footer-link-privacy">
              <span className="text-white/70 hover:text-white transition-colors text-sm">Privacy Policy</span>
            </Link>
            <Link href="/policies" data-testid="footer-link-terms">
              <span className="text-white/70 hover:text-white transition-colors text-sm">Terms & Conditions</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
