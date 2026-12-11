import FuzzyCritterFooter, { type FooterColumn, type FooterLink } from "./fuzzy-critter-footer"

const WA_URL =
  "https://wa.me/917707070001?text=Hi%2C%20I%20would%20like%20to%20book%20a%20psychiatry%20OPD%20appointment%20in%20Bangalore."

const TULASI_COLUMNS: FooterColumn[] = [
  {
    title: "Care",
    links: [
      { label: "Concerns we treat", href: "#conditions" },
      { label: "When to consult", href: "#when-help" },
      { label: "Your OPD visit", href: "#steps-heading" },
      { label: "Dr. Anu Yadav", href: "#doctor-heading" },
    ],
  },
  {
    title: "JP Nagar Clinic",
    links: [
      { label: "Request appointment", href: "#book" },
      { label: "Inside our clinic", href: "#clinic-gallery" },
      { label: "Recognition", href: "#recognition" },
      { label: "Visit us in JP Nagar", href: "#location-heading" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "+91 77070 70001", href: "tel:+917707070001" },
      { label: "WhatsApp", href: WA_URL },
      { label: "Get directions", href: "https://share.google/et1erEvh3AgsipStV" },
      { label: "FAQ", href: "#faq-heading" },
    ],
  },
]

const TULASI_LEGAL: FooterLink[] = [
  { label: "Privacy Policy", href: "https://www.tulasihealthcare.com/privacy-policy/" },
  { label: "NABH Accredited", href: "#recognition" },
  { label: "100% Confidential", href: "#faq-heading" },
  { label: "Est. 2002", href: "#comparison" },
]

export function TulasiFooter() {
  return (
    <FuzzyCritterFooter
      wordmark="Tulasi"
      name="Tulasi Healthcare"
      tagline="NABH-accredited psychiatric and rehabilitation care across Delhi NCR since 2002. 166, 4th Cross Road, JP Nagar 4th Phase, Bengaluru 560078."
      columns={TULASI_COLUMNS}
      legal={TULASI_LEGAL}
      copyright="© 2026 Tulasi Healthcare. All rights reserved. · NABH Accredited · 100% Confidential · Est. 2002"
      dropLabel="Drop them again"
      className="tulasi-critter-footer"
    />
  )
}

export default TulasiFooter
