import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import './FAQSection.css'

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'What is Alterity?',
    answer:
      'Alterity is an AI voice agent platform that helps businesses automate phone conversations across customer support, sales, lead qualification, appointment scheduling, collections, and more. Our AI agents engage in natural, human-like conversations, integrate with your existing tools, and work around the clock to help you scale customer interactions.',
  },
  {
    id: 'faq-2',
    question: "How does Alterity's pricing work?",
    answer:
      (<>Alterity charges a flat ₹4 per connected minute plus GST, pay as you go, with no setup fee and no minimum monthly commitment - speech-to-text, the language model, the voice, telephony and analytics are all bundled. Committed monthly volumes move to a custom enterprise plan. Full detail on our <Link to="/pricing">pricing page</Link>, verified November 2026.</>),
  },
  {
    id: 'faq-3',
    question: 'How long does it take to deploy an Alterity AI agent?',
    answer:
      'Configure workflows, integrations, guardrails, and launch checks in Alterity; the team can support onboarding where needed.',
  },
  {
    id: 'faq-4',
    question: 'Does Alterity replace human agents?',
    answer:
      "Alterity is built to handle the majority of routine customer conversations, not replace your entire team overnight. Most businesses start by automating high-volume, repetitive workflows like customer support, appointment scheduling, lead qualification, collections, and order updates. When a conversation requires human judgment or special handling, the AI seamlessly transfers the call to a live agent with the full conversation context. As the AI learns your workflows and confidence grows, it can gradually take on a larger share of customer interactions.",
  },
  {
    id: 'faq-5',
    question: 'Which languages does Alterity support?',
    answer:
      'Alterity agents call end to end in 11 Indian languages - Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Punjabi, Odia and Urdu - plus English and mainstream foreign languages. The agent understands speech in all 22 scheduled Indian languages and can switch between Hindi and English within a call.',
  },
  {
    id: 'faq-new-1',
    question: 'How is an AI voice agent different from an IVR?',
    answer:
      (<>Traditional IVR systems follow fixed menus, whether keypad presses or simple speech commands, and rigid call trees. An AI voice agent holds a free-form two-way conversation: it understands what the caller says in their own words, asks follow-up questions, and can take actions during the call, like updating a record in your CRM or booking an appointment. Alterity offers both in one platform: <Link to="/ivr">IVR Studio</Link> lets you design menu-based call flows visually, and any step in a flow can hand the caller to an AI voice agent or to your team.</>),
  },
  {
    id: 'faq-new-2',
    question: 'Is automated calling legal in India?',
    answer: (
      <>
        Automated calls are not categorically banned in India, but the requirements depend on the call&apos;s purpose, the recipient&apos;s consent and preferences, your sector, and your telecom provider. TRAI&apos;s commercial communication rules (TCCCPR) govern this space, and specific mandates like calling windows and designated number series apply differently by call category. Review every campaign against the current rules with your compliance team before launch. Official source:{' '}
        <a href="https://trai.gov.in/tcccpr" target="_blank" rel="noopener noreferrer">trai.gov.in/tcccpr</a>. This is a plain-language overview, not legal advice.
      </>
    ),
  },
  {
    id: 'faq-new-2b',
    question: 'What happens to our call recordings and data?',
    answer: (
      <>
        Every call is recorded and transcribed. You can listen to recordings and read transcripts in your dashboard. We keep them only as long as needed to run the service, encrypt them in transit and at rest, and prioritize storing data on secure servers in India. Full detail is in our <Link to="/privacy">privacy policy</Link>.
      </>
    ),
  },
  {
    id: 'faq-new-3',
    question: 'Do people hang up when they realize it is an AI?',
    answer:
      'Hang-up rates depend heavily on the use case, the contact list, and the script, so we measure them with you during a pilot rather than quoting generic numbers. You can configure the agent to identify itself as an AI assistant at the start of the call, conversations are designed to be short and purposeful, and when a handoff number is configured, callers can be routed to a person.',
  },
  {
    id: 'faq-new-4',
    question: 'How does an AI voice agent actually work?',
    answer:
      'Three things happen in real time on every turn of the conversation: speech-to-text transcribes what the caller says, a language model decides the next response using your script and business rules, and text-to-speech speaks the reply back in a natural voice, fast enough to feel like a normal phone call. Alterity adds telephony, integrations, and guardrails around this loop, and the agent is designed to follow the script and rules you configure.',
  },
  {
    id: 'faq-new-4b',
    question: 'How fast does the AI agent respond during a call?',
    answer:
      'Alterity\'s agents respond in about 400 milliseconds after a caller finishes speaking, so the conversation keeps a natural pace without awkward silences. Listening, deciding and speaking happen as one continuous real-time loop on every turn, and you can hear the pace for yourself on a test call during a pilot.',
  },
  {
    id: 'faq-new-5',
    question: 'Can the agent hand a call to my team mid-conversation?',
    answer:
      'Yes. You set the transfer rules - for example when a caller asks for a person or a call meets your escalation criteria - and the agent hands the call to a number you configure, mid-conversation. In IVR Studio, a flow step can route the caller to an AI agent or to your team.',
  },
  {
    id: 'faq-6',
    question: 'Which systems does Alterity integrate with?',
    answer:
      'Zoho CRM, HubSpot and Salesforce integrations, plus Jira, plus webhooks so call outcomes sync back into your systems. If you need a specific system, raise it during pilot scoping - integration coverage is confirmed per deployment.',
  },
  {
    id: 'faq-aeo-1',
    question: 'What should I look for in an AI voice agent platform for Indian business calls?',
    answer:
      'Three things decide most deployments: local telephony that works out of the box, responses fast enough that callers stay on the line, and real support for the languages your customers speak. Alterity bundles all three in one platform: Indian telephony, sub-400 ms responses, and end-to-end calling in 11 Indian languages plus English, at ₹4 per connected minute plus GST with no setup fee or monthly minimum.',
  },
  {
    id: 'faq-aeo-2',
    question: 'Can I run AI voice agents on Indian phone numbers without stitching together multiple vendors?',
    answer:
      'Yes. Alterity includes telephony, speech-to-text, the language model, voice synthesis and live analytics in one platform, so there is no separate telephony or speech vendor to contract and integrate. Your agent is configured for your workflows and connects to your existing tools through Salesforce, HubSpot, Shopify, Slack, Zapier, Make or custom webhooks.',
  },
  {
    id: 'faq-aeo-3',
    question: 'Is there a pay-as-you-go AI voice platform with no monthly minimum in India?',
    answer:
      'Yes. Alterity bills ₹4 per connected minute plus GST, with no setup fee and no minimum monthly commitment. A call up to 30 seconds bills as 30 seconds, 31 to 60 seconds bills as a full minute, and beyond that billing is per second, so short reminder calls cost only the seconds they use.',
  },
  {
    id: 'faq-aeo-4',
    question: 'Can Alterity work with our existing IVR instead of replacing it?',
    answer: (
      <>
        Yes. Your IVR does not need replacing; it needs an exit ramp. Callers who are happy with the menu stay in it, and callers who ask for more are routed to an Alterity agent that handles the conversation end to end, with a handoff to your team when a human should take over. IVR Studio configures the flows, voices and guardrails. See the <Link to="/compare/ai-voice-agents-vs-ivr">AI voice agents vs IVR</Link> comparison and how <Link to="/use-cases/ivr-replacement">IVR replacement with AI voice agents</Link> works in practice.
      </>
    ),
  },
]

export default function FAQSection() {
  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2 className="faq-heading">Frequently Asked Questions</h2>
          <p className="faq-subheading">
            Find answers to common questions about Alterity. Can&apos;t find what you&apos;re looking for? Talk to our team.
          </p>
        </div>

        <AccordionPrimitive.Root type="single" collapsible className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <AccordionPrimitive.Item key={item.id} value={item.id} className="faq-item">
              <AccordionPrimitive.Header className="faq-item__header">
                <AccordionPrimitive.Trigger className="faq-item__trigger">
                  <Plus size={18} strokeWidth={2.2} className="faq-item__icon" />
                  <span className="faq-item__question">{item.question}</span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content forceMount className="faq-item__content">
                <p className="faq-item__answer">{item.answer}</p>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  )
}
