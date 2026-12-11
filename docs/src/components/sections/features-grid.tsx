import {
  ImageDown,
  Languages,
  Palette,
  Search,
  Library,
  Stethoscope,
  Layers,
  ArrowRightLeft,
  Compass,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { useTranslations } from '@/i18n/index'
import { MagicBento } from '@/components/effects/magic-bento'
import type { BentoCardData } from '@/components/effects/magic-bento'
import { Section } from '@/theme'
import { Reveal } from '@/components/animations'

const FEATURE_ICONS: ComponentType<{ className?: string }>[] = [
  ImageDown,
  Languages,
  Palette,
  Search,
  Library,
  Stethoscope,
  Layers,
  ArrowRightLeft,
  Compass,
]

export const FeaturesGrid = () => {
  const t = useTranslations()

  const features: BentoCardData[] = t.features.map((feature, index) => ({
    label: feature.label,
    title: feature.title,
    description: feature.description,
    icon: FEATURE_ICONS[index],
  }))

  return (
    <Section maxWidth="xl" className="relative max-md:pb-0">
      <Reveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl text-center font-black tracking-tighter text-body">
            {t.featuresTitle}
          </h2>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-paragraph mt-2">
            {t.featuresDescription}
          </p>
        </div>
      </Reveal>

      <MagicBento
        variant="featured"
        data={features}
        textAutoHide
        enableStars
        enableSpotlight
        enableBorderGlow
        clickEffect
        enableMagnetism
        spotlightRadius={200}
        particleCount={12}
        glowColor="61, 139, 250"
        enableTilt
      />
    </Section>
  )
}
