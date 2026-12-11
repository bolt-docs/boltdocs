import { FeaturesGrid } from '@/components/sections/features-grid'
import { Integrations } from '@/components/sections/integrations'
import { Hero } from '@/components/sections/hero'
import { FeaturedResources } from '@/components/sections/featured-resources'
import { Architecture } from '@/components/sections/architecture'
import { QuickStart } from '@/components/sections/quick-start'
import { Cta } from '@/components/sections/cta'

export default function HomePage() {
  return (
    <div className="font-sans antialiased">
      <Hero />
      <Integrations />
      <FeaturesGrid />
      <Architecture />
      <QuickStart />
      <FeaturedResources />
      <Cta />
    </div>
  )
}
