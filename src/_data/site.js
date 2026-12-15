/**
 * Site-wide settings. Most open items are marked TODO-RYAN.
 * Page copy lives in src/index.njk and src/studio.njk.
 */

const formEndpoint = "https://formspree.io/f/placeholder";

module.exports = {
  name: "Labrador",
  // Absolute origin used for canonical and social URLs.
  // The GitHub Actions workflow sets SITE_URL. Local builds use the project Pages URL.
  url: (process.env.SITE_URL || "https://bidhound-app.github.io/labrador-site").replace(/\/$/, ""),
  email: "hello@labradorinc.com",
  // TODO-RYAN: confirm hello@labradorinc.com is the inbox that should receive inquiries.
  address: "Washington, DC",
  // TODO-RYAN: no street address was published. The footer shows the city only.
  linkedin: "https://www.linkedin.com/company/labradorinc",
  // TODO-RYAN: X and Instagram slots on the Framer site were empty placeholders and are not rendered.
  year: 2026,
  // TODO-RYAN: replace formEndpoint with one Formspree form (or similar), e.g. https://formspree.io/f/abcdwxyz
  // Both the project inquiry and the footer newsletter post here, distinguished by the form-name field.
  formEndpoint,
  formPending: /placeholder/i.test(formEndpoint),
  // TODO-RYAN: set a Cal.com or Calendly URL. Empty keeps the button and shows a short placeholder note.
  bookCallUrl: "",
  // TODO-RYAN: add Work, Journal, or Gallery here only after real content exists. One-line change.
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/studio/" },
  ],
  // Service names are shared by the Home cards and the inquiry form.
  // TODO-RYAN: the old Framer form used shorter labels (IT Consult, Helpdesk Services). These match the Home titles.
  services: [
    {
      title: "IT Operations & Helpdesk",
      tag: "We Support",
      body: "We keep your people, devices, and systems running smoothly, with responsive support and proactive care that lets your team stay focused on the work.",
    },
    {
      title: "Custom Software",
      tag: "We Build",
      body: "We design and build software around how your business actually operates, turning complex workflows into tools that feel simple and refined.",
    },
    {
      title: "Pre-Built Software",
      tag: "",
      body: "We offer ready-to-use products built for specific industries, giving your team proven capabilities from day one without the wait of a custom build.",
    },
    {
      title: "IT Consultations",
      tag: "We Advise",
      body: "We help you assess your technology, security, and roadmap, offering clear guidance so every decision moves your business forward with confidence.",
    },
  ],
};
