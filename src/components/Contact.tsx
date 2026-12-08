
import { whatsappLink } from '../lib/links'
import type { SiteConfig } from '../config/site'
import DimensionalField from './ui/dimensional-field'
import ShinyButton from './ui/shiny-button'

interface ContactProps {
  contact: SiteConfig['contact']
}

export function Contact({ contact }: ContactProps) {
  const whatsappUrl = whatsappLink(
    contact.whatsappNumber,
    contact.whatsappMessage,
  )

  return (
    <section
      id="contact"
      className="contact on-dark contact--field"
      aria-labelledby="contact-title"
    >
      <div className="contact__field" aria-hidden="true">
        <DimensionalField
          mode="dark"
          saturation={0.85}
          brightness={0.72}
          className="contact__field-frame"
        />
      </div>

      <div className="container contact__inner">
        <h2 id="contact-title" className="contact__title">
          Have an idea?
          <br />
          Let's make it real.
        </h2>

        <p className="contact__text">
          Your business has potential. Let's build the digital presence
          to take it further.
        </p>

        <div className="contact__actions">
          {whatsappUrl && (
            <ShinyButton
              label="Let's talk about your project"
              onClick={() =>
                window.open(
                  whatsappUrl,
                  '_blank',
                  'noopener,noreferrer'
                )
              }
              fillColor="#063D2E"
              labelColor="#FFFFFF"
              accentColor="#35D99A"
              accentSoftColor="#E5F5C8"
              sweepDuration={3}
              cornerRadius={32}
            />
          )}
        </div>
      </div>
    </section>
  )
}
