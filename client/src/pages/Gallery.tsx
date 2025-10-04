import GalleryGrid from "@/components/GalleryGrid";
import trainingImage from "@assets/generated_images/Gallery_training_session_image_ce403eb0.png";
import patrolImage from "@assets/generated_images/Gallery_office_security_patrol_3e3d403e.png";
import eventImage from "@assets/generated_images/Gallery_wedding_event_security_a08b5db2.png";
import controlImage from "@assets/generated_images/Gallery_control_room_monitoring_661e83aa.png";
import nightImage from "@assets/generated_images/Gallery_night_security_duty_42629ffc.png";
import guardImage from "@assets/generated_images/Security_guard_service_image_6117f31c.png";
import gunmanImage from "@assets/generated_images/Armed_security_gunman_image_c02365b2.png";
import psoImage from "@assets/generated_images/PSO_personal_security_officer_99b74a80.png";

export default function Gallery() {
  const images = [
    { src: trainingImage, alt: "Security training session", category: "Training" },
    { src: patrolImage, alt: "Office security patrol", category: "Security Staff" },
    { src: eventImage, alt: "Wedding event security", category: "Events" },
    { src: controlImage, alt: "Control room monitoring", category: "Client Sites" },
    { src: nightImage, alt: "Night security duty", category: "Security Staff" },
    { src: guardImage, alt: "Professional security guard", category: "Security Staff" },
    { src: gunmanImage, alt: "Armed security personnel", category: "Security Staff" },
    { src: psoImage, alt: "Personal security officer", category: "Security Staff" },
  ];

  return (
    <div>
      <section className="py-20 md:py-32" data-testid="section-gallery">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6 text-foreground">Our Gallery</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Take a look at our professional security teams in action across various locations and events.
            </p>
          </div>

          <GalleryGrid images={images} />
        </div>
      </section>
    </div>
  );
}
