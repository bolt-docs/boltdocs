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
    <Section id="features" maxWidth="xl" className="relative max-md:pb-0">
      <Reveal>
        <div className="mb-16 text-center">
          <h2 className="text-center text-3xl font-black tracking-tighter text-body md:text-5xl">
            {t.featuresTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-lg leading-relaxed text-paragraph">
            {t.featuresDescription}
          </p>
        </div>
      </Reveal>

      {/* The spotlight and the border glow are the whole effect on purpose:
          a tilt plus magnetism plus particles on nine cards is noise. */}
      <MagicBento
        variant="featured"
        data={features}
        textAutoHide
        enableStars={false}
        enableSpotlight
        enableBorderGlow
        spotlightRadius={260}
        glowColor="61, 139, 250"
      />
    </Section>
  )
}
