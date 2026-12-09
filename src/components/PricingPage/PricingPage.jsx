import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import './PricingPage.css'
import FlowButton from '../FlowButton/FlowButton'
import { Link } from 'react-router-dom'
import PricingSection from './PricingSection'

const PRICING_FAQ_ITEMS = [
  {
    id: 'pricing-faq-1',
    question: 'How is Alterity priced?',
    answer:
      "Alterity is priced on connected AI conversation minutes, not per agent seat or software license. You pay only for the time your AI actually spends on live calls.",
  },
  {
    id: 'pricing-faq-2',
    question: "What's the difference between Pay as you go and Enterprise?",
    answer:
      "Pay as you go gives you the full stack — STT, TTS, LLM reasoning, telephony, and analytics — at a flat ₹4/connected minute with no minimum. Enterprise adds advanced platform controls, analytics, integrations, private deployment options, priority support, and pricing based on your volume.",
  },
  {
    id: 'pricing-faq-3',
    question: 'Is there a setup fee?',
    answer:
      "No. Pay as you go is a flat per-minute rate with no setup fee — STT, TTS, LLM, telephony, and analytics are all bundled in. Enterprise onboarding and deployment options are scoped during the volume review.",
  },
  {
    id: 'pricing-faq-4',
    question: 'Do rates come down at higher volume?',
    answer:
      "Yes. Once your monthly call volume justifies it, Enterprise unlocks a custom rate below the standard per-minute price, along with private deployment and compliance features Pay as you go doesn't include.",
  },
  {
    id: 'pricing-faq-5',
    question: 'Do you charge per seat or per license?',
    answer:
      "No. We don't sell per-agent seats or software licenses. Because pricing is usage-based, you can deploy as many AI agents as you need without extra licensing cost.",
  },
  {
    id: 'pricing-faq-6',
    question: 'How fast can we get a quote?',
    answer:
      "Reach out via the contact button below with your monthly call volume and use case, and our team will follow up with a tailored quote, typically within one business day.",
  },
  {
    id: 'pricing-faq-7',
    question: 'What does a month of AI calling cost?',
    answer:
      "Alterity charges a flat ₹4 per connected minute plus GST, with no setup fee and no minimum - speech-to-text, the language model, the voice, telephony and analytics are bundled. Billing works in steps: a call of up to 30 seconds is billed as 30 seconds, a call longer than 30 seconds and up to 60 seconds is billed as one minute, and beyond one minute you pay per second. Any answered call counts as connected, including short pickups and answering machines. For example, a 20-second call bills 30 seconds (₹2), a 45-second call bills one minute (₹4), and a 90-second call bills 90 seconds (₹6) - all plus GST. A month with 10,000 billable minutes, after this per-call rounding, costs ₹40,000 plus GST.",
  },

  {
    id: 'pricing-faq-8',
    question: 'How much does an AI voice calling agent cost per minute in India?',
    answer:
      'Alterity bills ₹4 per connected minute plus GST, with no setup fee and no monthly minimum. A call up to 30 seconds bills as 30 seconds, 31 to 60 seconds bills as a full minute, and beyond that billing is per second.',
  },
]

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <PricingSection />

      <div className="pricing-faq">
        <div className="pricing-faq__inner">
          <div className="pricing-faq__header">
            <h2 className="pricing-faq__heading">Pricing questions, answered</h2>
            <p className="pricing-faq__subheading">
              A few things founders and ops teams usually ask before they talk to us.
            </p>
          </div>

          <AccordionPrimitive.Root type="single" collapsible className="pricing-faq__list">
            {PRICING_FAQ_ITEMS.map((item) => (
              <AccordionPrimitive.Item key={item.id} value={item.id} className="pricing-faq__item">
                <AccordionPrimitive.Header className="pricing-faq__item-header">
                  <AccordionPrimitive.Trigger className="pricing-faq__trigger">
                    <Plus size={18} strokeWidth={2.2} className="pricing-faq__icon" />
                    <span className="pricing-faq__question">{item.question}</span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content forceMount className="pricing-faq__content">
                  <p className="pricing-faq__answer">{item.answer}</p>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>

          <p className="pricing-faq__related">
            <Link to="/pricing-comparison">Compare AI voice agent pricing in India</Link>
            {' or '}
            <Link to="/calculator">Estimate your savings with the cost calculator</Link>.
          </p>

          <div className="pricing-faq__footer">
            <p className="pricing-faq__footer-text">Still have questions?</p>
            <FlowButton text="Contact us" variant="outlined" />
          </div>
        </div>
      </div>
    </div>
  )
}
