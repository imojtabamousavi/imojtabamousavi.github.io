const image = (name) => `img/emonshi-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;

export const emonshi = {
  slug: "emonshi",
  title: "Emonshi",
  eyebrow: "Clinic management software · Product case study · 2021",
  description: "Redesigning clinic management around appointments, patient records, and staff workflows.",
  thumbnail: image("Thumbnail - Emonshi"),
  thumbnailAlt: "Emonshi clinic management interface on a dark blue cover",
  thumbnailStyle: "artwork",
  coverBackground: "#0a0854",
  coverLayers: ["img/emonshi-cover-1.webp"],
  thumbnailBackground: "#0a0854",
  intro: "Clinic management software for health clinics",
  heroImage: image("Header"),
  heroAlt: "Emonshi case study header with clinic management software preview",
  heroStyle: "artwork",
  sections: [
    {
      type: "overview", title: "About the project",
      about: "Emonshi is a B2B platform that helps health clinics manage appointments and patient records. The team planned to extend the platform to other service businesses, including sports clubs, legal practices, salons, and catering.",
      role: "I redesigned an MVP used by two clinics for seven months. I spoke directly with doctors and secretaries, gathered feedback, and improved the experience. I worked closely with the CEO, CTO, and developers.",
      contributions: ["User research", "Competitive analysis", "Information architecture", "Wireframing", "UI design", "Design system", "Testing", "Developer collaboration"],
      metrics: [{ value: "2", label: "Clinics using the MVP" }, { value: "7 months", label: "MVP use before redesign" }],
    },
    {
      type: "problem", title: "Problems and solutions",
      problem: "Clinics struggled to manage patient records. Doctors needed fast access to previous visits, while disconnected appointment systems made booking difficult for patients and staff.",
      goal: "Create one system for appointments, patient information, visit history, and transactions, with access suited to each clinic role.",
      points: [
        { title: "Scattered patient history", body: "Doctors could not quickly review earlier visits or understand a returning patient's needs." },
        { title: "Slow scheduling", body: "Secretaries spent time finding available slots and creating appointments." },
        { title: "Difficult records", body: "Patient details, transactions, and appointments were hard to archive and retrieve." },
      ],
      solutions: ["Accessible patient profiles, history, and transactions", "Quick appointment flow for service, doctor, date, and payment", "Role-specific access for doctors, secretaries, and clinic admins"],
    },
    { type: "product", title: "Booked without", accent: "leaving the page", kicker: "Scheduling", intro: "The new appointment panel opens over the patient’s record. Service, doctor, time, and payment are all in one place, and the calendar slides out beside it.", images: [{ src: image("Quick appointment"), alt: "Emonshi quick appointment scheduling screens", caption: "Quick appointment" }] },
    { type: "roleSwitch", title: "One product,", accent: "two jobs", kicker: "Doctor and secretary", intro: "A doctor and a secretary open the same system for different reasons. Switch between them, then pick a need to see what answers it.", roles: [
      { name: "Doctor", image: "em-doctor", alt: "Patient history screen with a summary, today's visit, and past visits", person: "Dr. Jack Summer", job: "Cardiologist, 41", needs: [
        { title: "Know the patient in seconds", body: "A summary box holds the critical facts: age, conditions, and the reason for the visit.", x: 18.3, y: 15, w: 80, h: 27.4 },
        { title: "Write it down during the visit", body: "Notes and images for today sit in the middle of the page.", x: 18.3, y: 43.9, w: 80, h: 32.4 },
        { title: "Look back at earlier visits", body: "Past visits are listed by date, right under today’s notes.", x: 18.3, y: 77.8, w: 80, h: 21.6 } ] },
      { name: "Secretary", image: "em-desk", alt: "Customer list with search, export, and new appointment", person: "Sara Jonson", job: "Clinic secretary", needs: [
        { title: "Find a patient fast", body: "One search box for name, national number, or transaction.", x: 25.5, y: 2.2, w: 26, h: 5 },
        { title: "Book in the middle of a call", body: "New appointment is on every screen, always in the same corner.", x: 81.3, y: 1.8, w: 12, h: 5 },
        { title: "Export the data", body: "Filter the list first, then export what’s left.", x: 91.2, y: 15.6, w: 7, h: 4.8 } ] },
    ] },
    { type: "product", title: "Clinic management", kicker: "Administration", intro: "Clinic admins manage staff, services, days off, holidays, and clinic information from one place.", images: [{ src: image("Clinic Managenent"), alt: "Emonshi clinic staff, service, and settings management screens", caption: "Clinic management" }] },
    { type: "dayTimeline", title: "Forty days,", accent: "start to finish", kicker: "Timeline", intro: "Research, design, testing, and development overlapped, so feedback could still change the design. Scroll or drag through the days.", tasks: [
      { name: "UX research", from: 0, to: 10.2, color: "#0042f5" }, { name: "Competitive analysis", from: 0, to: 16.6, color: "#0042f5" }, { name: "Architecture", from: 0, to: 24, color: "#0042f5" }, { name: "Wireframes", from: 17.8, to: 34.4, color: "#0042f5" }, { name: "UI research", from: 34.4, to: 45.6, color: "#12ab87" }, { name: "Style guide", from: 46.7, to: 56.2, color: "#12ab87" }, { name: "UI design", from: 46.7, to: 68.7, color: "#12ab87" }, { name: "Testing", from: 69.8, to: 97, color: "#12ab87" }, { name: "Development", from: 77.4, to: 100, color: "#6f778b" }, { name: "Feedback", from: 81.9, to: 92.2, color: "#6f778b" },
    ] },
    {
      type: "visual", title: "Design system",
      intro: "A shared system of typography, color, buttons, and grid rules made the design process faster and more consistent.",
      colors: ["#252A45", "#6F778B", "#0042F5", "#CED5DF", "#F0F2F5"],
      details: [
        { title: "Typography", body: "Inter forms the type scale, from 32 px headings to 12 px metadata." },
        { title: "Grid", body: "A defined grid system organizes dense clinic data and forms." },
        { title: "Buttons", body: "Primary, secondary, and disabled states make actions consistent across screens." },
      ],
    },
    { type: "accessibility", title: "Accessibility check", intro: "I checked the interface colors against the WCAG contrast guidelines. These three pairs all pass AA.", values: ["6.78:1", "14.04:1", "9.5:1"] },
    { type: "text", title: "More than 20 screens", body: "The final design spans more than 20 screens across patient, appointment, and clinic management workflows.", image: image("Screens"), imageAlt: "Gallery of more than 20 Emonshi interface screens" },
  ],
};
