import TestimonialCard from "@/components/TestimonialCard";
import client1 from "@assets/generated_images/Client_testimonial_headshot_one_6a176884.png";
import client2 from "@assets/generated_images/Client_testimonial_headshot_two_6868ea52.png";
import client3 from "@assets/generated_images/Client_testimonial_headshot_three_657ccca1.png";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      designation: "General Manager",
      company: "Grand Hotel Goa",
      review: "Group One Security has been protecting our hotel for over 3 years. Their professional team and 24/7 vigilance give us complete peace of mind. The guards are always alert, courteous to guests, and handle situations with great professionalism.",
      image: client1,
      rating: 5,
    },
    {
      name: "Priya Sharma",
      designation: "CEO",
      company: "TechCorp India",
      review: "Exceptional service! Their PSO team is highly professional and discrete. We feel completely secure with Group One handling our executive protection. They've proven their reliability time and again during high-stakes business meetings and events.",
      image: client2,
      rating: 5,
    },
    {
      name: "Michael D'Souza",
      designation: "Event Manager",
      company: "Celebrations Goa",
      review: "We've used their event security services for numerous high-profile weddings and corporate events. Always professional, well-coordinated, and reliable. Their bouncers manage crowds expertly while maintaining a friendly atmosphere.",
      image: client3,
      rating: 5,
    },
    {
      name: "Anjali Patel",
      designation: "Property Manager",
      company: "Skyline Residences",
      review: "Our residential complex has never felt safer. Group One's security guards are vigilant, professional, and great with residents. The management team is responsive to our needs and always provides solutions promptly.",
      image: client1,
      rating: 5,
    },
    {
      name: "Vikram Singh",
      designation: "Operations Head",
      company: "Goa Industrial Park",
      review: "We have multiple facilities across Goa, and Group One manages security for all of them seamlessly. Their armed security personnel are well-trained, and the housekeeping team maintains our premises impeccably.",
      image: client2,
      rating: 5,
    },
  ];

  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">Client Testimonials</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hear what our valued clients have to say about our security services and commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
