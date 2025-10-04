import GalleryGrid from '../GalleryGrid'
import image1 from '@assets/generated_images/Gallery_training_session_image_ce403eb0.png'
import image2 from '@assets/generated_images/Gallery_office_security_patrol_3e3d403e.png'

export default function GalleryGridExample() {
  const images = [
    { src: image1, alt: "Training session", category: "Training" },
    { src: image2, alt: "Office patrol", category: "Security Staff" },
  ]
  
  return <GalleryGrid images={images} />
}
