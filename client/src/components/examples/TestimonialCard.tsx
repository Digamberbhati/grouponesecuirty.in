import TestimonialCard from '../TestimonialCard'
import clientImage from '@assets/generated_images/Client_testimonial_headshot_one_6a176884.png'

export default function TestimonialCardExample() {
  return (
    <TestimonialCard
      name="Rajesh Kumar"
      designation="General Manager"
      company="Grand Hotel Goa"
      review="Group One Security has been protecting our hotel for over 3 years. Their professional team and 24/7 vigilance give us complete peace of mind."
      image={clientImage}
      rating={5}
    />
  )
}
