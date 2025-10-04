import ServiceCard from '../ServiceCard'
import { Shield } from 'lucide-react'

export default function ServiceCardExample() {
  return (
    <ServiceCard 
      icon={Shield}
      title="Security Guard"
      description="Professional security guards trained to protect your premises 24/7 with vigilance and expertise."
    />
  )
}
