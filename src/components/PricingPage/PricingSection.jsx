import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import TimelineContent from '../ui/TimelineContent'
import { VOLUME_TIERS, formatRate } from '../../lib/pricing'
import './PricingSection.css'

const PLANS = [
  {
    key: 'payg',
    name: 'Pay as you go',
    badge: 'Flexible',
    description:
      'The full stack — STT, TTS, LLM reasoning, telephony, and analytics — bundled into one per-minute rate. No setup fee.',
    features: [
      'Pay only for connected minutes',
      'Full platform: STT, TTS, LLM, telephony & analytics',
      'No contracts or long-term commitments',
      'Scale seamlessly as your call volume grows',
    ],
    ctaLabel: 'Get Started',
    ctaVariant: 'light',
  },
  {
    key: 'enterprise',
    name: 'Enterprise plan',
    description: 'Platform controls, analytics, integrations, and private deployment options for teams running voice AI at scale.',
    features: [
      'Custom usage pricing for your call volume',
      'Advanced platform controls and analytics',
      'Integrations and private deployment options',
      'Priority onboarding and support',
    ],
    ctaLabel: 'Contact Sales',
    ctaVariant: 'dark',
  },
]

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// One digit of the odometer: a column of 0-9 that springs to the new digit.
function RollingDigit({ digit }) {
  return (
    <span className="roll-digit" aria-hidden="true">
      <motion.span
        className="roll-digit__col"
        initial={false}
        animate={{ y: `-${digit * 1.25}em` }}
        transition={{ type: 'spring', stiffness: 170, damping: 22, mass: 0.6 }}
      >
        {DIGITS.map((n) => (
          <span className="roll-digit__n" key={n}>
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

function RollingPrice({ value }) {
  return (
    <span className="plan-card__amount roll-price">
      <span className="sr-only">{value}</span>
      <span className="roll-price__digits" aria-hidden="true">
        {value.split('').map((char, index) =>
          /\d/.test(char) ? (
            <RollingDigit key={index} digit={Number(char)} />
          ) : (
            <span className="roll-price__sep" key={index}>
              {char}
            </span>
          )
        )}
      </span>
    </span>
  )
}

function RangeSelect({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const tier = VOLUME_TIERS.find((entry) => entry.id === value) || VOLUME_TIERS[0]

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="plan-card__select" ref={rootRef}>
      <button
        type="button"
        className="plan-card__select-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Monthly connected minutes: ${tier.label}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{tier.label}</span>
        <ChevronDown size={16} strokeWidth={2} className={`plan-card__select-chevron${open ? ' is-open' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="plan-card__menu"
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {VOLUME_TIERS.map((entry) => (
              <li key={entry.id} role="option" aria-selected={entry.id === value}>
                <button
                  type="button"
                  className={`plan-card__option${entry.id === value ? ' is-selected' : ''}`}
                  onClick={() => {
                    onChange(entry.id)
                    setOpen(false)
                  }}
                >
                  <span>{entry.label}</span>
                  <span className="plan-card__option-rate">₹{formatRate(entry.rate)}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

function handleTalkToSales() {
  window.dispatchEvent(new CustomEvent('open-contact-modal'))
}

export default function PricingSection() {
  const [tierId, setTierId] = useState(VOLUME_TIERS[0].id)
  const tier = VOLUME_TIERS.find((entry) => entry.id === tierId) || VOLUME_TIERS[0]

  return (
    <section className="pricing-section2">
      <div className="pricing-section2__glow" aria-hidden="true" />

      <div className="pricing-section2__head">
        <TimelineContent
          as="h1"
          animationNum={0}
          className="pricing-section2__heading"
        >
          Per-minute pricing,{' '}
          <TimelineContent
            as="span"
            animationNum={1}
            className="pricing-section2__heading-highlight"
          >
            everything bundled in
          </TimelineContent>
        </TimelineContent>

        <TimelineContent
          as="p"
          animationNum={2}
          className="pricing-section2__subtext"
        >
          No separate bills for STT, TTS, LLM tokens, or telephony. The price is the price.
        </TimelineContent>
      </div>

      <div className="pricing-section2__pair">
        {PLANS.map((plan, index) => (
          <TimelineContent key={plan.key} as="div" animationNum={3 + index}>
            <div className="plan-card">
              <div className="plan-card__top">
                <h2 className="plan-card__name">{plan.name}</h2>
                {plan.badge && <span className="plan-card__badge">{plan.badge}</span>}
              </div>

              <p className="plan-card__description">{plan.description}</p>

              <div className="plan-card__price">
                {plan.key === 'payg' ? (
                  <>
                    <span className="plan-card__currency">₹</span>
                    <RollingPrice value={formatRate(tier.rate)} />
                    <span className="plan-card__unit">/min</span>
                  </>
                ) : (
                  <span className="plan-card__amount plan-card__amount--custom">Custom</span>
                )}
              </div>

              {plan.key === 'payg' && (
                <div className="plan-card__band">
                  <span className="plan-card__band-label">Monthly connected minutes</span>
                  <RangeSelect value={tierId} onChange={setTierId} />
                </div>
              )}

              <ul className="plan-card__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} strokeWidth={2.2} className="plan-card__check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`plan-card__cta plan-card__cta--${plan.ctaVariant}`}
                onClick={handleTalkToSales}
              >
                {plan.ctaLabel}
              </button>
            </div>
          </TimelineContent>
        ))}
      </div>

      <TimelineContent as="p" animationNum={5} className="pricing-section2__footnote">
        All rates in INR, exclusive of GST. Billed per connected minute in 30-second pulses.
      </TimelineContent>
    </section>
  )
}
