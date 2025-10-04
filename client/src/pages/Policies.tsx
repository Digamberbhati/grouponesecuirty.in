import { Card } from "@/components/ui/card";
import { Shield, FileText, HelpCircle } from "lucide-react";

export default function Policies() {
  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-policies">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">Policies & Support</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Important information about our policies and how we can help you.
            </p>
          </div>

          <div className="space-y-8">
            <Card className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-3xl mb-2 text-foreground">Privacy Policy</h2>
                  <p className="text-sm text-muted-foreground">Last updated: October 2024</p>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Information We Collect</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Group One Security respects your privacy. We collect only necessary information to provide our security services effectively, including contact details, property information, and security requirements.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">How We Use Your Information</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Your information is used solely to deliver security services, communicate with you about your account, and improve our service quality. We never share your personal information with third parties without your explicit consent.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Data Security</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We implement industry-standard security measures to protect your data. All client information is stored securely and accessed only by authorized personnel on a need-to-know basis.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Your Rights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to access, correct, or delete your personal information at any time. Contact us at info@grouponesecurity.com to exercise these rights.
                </p>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-3xl mb-2 text-foreground">Terms & Conditions</h2>
                  <p className="text-sm text-muted-foreground">Last updated: October 2024</p>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Service Agreement</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  By engaging Group One Security services, you agree to our terms of service. All security personnel are employed by Group One Security and operate under our supervision and guidelines.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Payment Terms</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Payment terms are specified in your service agreement. We accept various payment methods and provide flexible billing options based on your requirements.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Liability & Insurance</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  All our security personnel are fully licensed and insured. Group One Security maintains comprehensive liability insurance to protect our clients and staff.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Termination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Either party may terminate services with 30 days written notice, subject to the terms outlined in your service agreement.
                </p>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-3xl mb-2 text-foreground">Support & Help</h2>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">24/7 Emergency Support</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For immediate assistance or security emergencies, call our 24/7 hotline at <a href="tel:9145560600" className="text-primary hover:underline">9145560600</a> or <a href="tel:7775000240" className="text-primary hover:underline">7775000240</a>.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">General Inquiries</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For non-urgent matters, email us at <a href="mailto:info@grouponesecurity.com" className="text-primary hover:underline">info@grouponesecurity.com</a>. We respond to all inquiries within 24 hours.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Service Feedback</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Your feedback helps us improve. Contact our support team to share your experience or report any concerns about our services.
                </p>

                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">Office Hours</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our office is open Monday to Saturday, 9:00 AM - 6:00 PM. Visit us at our Panaji office for in-person consultations.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
