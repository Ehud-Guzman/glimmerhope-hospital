// Stirling Hospital service catalogue — written for a Kenyan, Busia-based,
// outpatient-focused hospital. The same data powers the services grid,
// navigation dropdown, booking form and each service detail page.
import {
  Activity,
  Ambulance,
  Baby,
  Briefcase,
  FlaskConical,
  Pill,
  Smile,
  Stethoscope,
} from "lucide-react";

export const services = [
  {
    slug: "outpatient-general-medicine",
    name: "Outpatient & General Medicine",
    shortName: "Outpatient Care",
    tagline: "Everyday consultations, chronic care and check-ups.",
    description:
      "Walk-in and booked consultations for adults and children, with follow-up for conditions such as hypertension and diabetes.",
    overview:
      "Most visits start here. Our clinical officers and doctors see patients for common illnesses, ongoing conditions and routine health checks. We keep consultation fees clear, explain every prescription in plain language, and only order the tests you actually need.",
    image: "/assets/images/patients.jpg",
    icon: Stethoscope,
    highlights: ["Walk-ins welcome", "Same-day consultations", "Chronic care follow-up"],
    services: [
      {
        title: "General consultations",
        description: "Assessment and treatment for fevers, infections, stomach upsets, skin conditions and general unwellness.",
      },
      {
        title: "Hypertension & diabetes care",
        description: "Regular reviews, blood pressure checks, medication refills and lifestyle guidance.",
      },
      {
        title: "Minor procedures",
        description: "Wound dressing, injections, ear syringing and other day procedures suited to an outpatient setting.",
      },
      {
        title: "Health checks & medical reports",
        description: "Pre-employment, school, insurance and travel medical examinations with clear documentation.",
      },
    ],
    steps: [
      { title: "Registration & triage", description: "Our team records your details and checks your vital signs before you see a clinician." },
      { title: "Consultation", description: "A doctor or clinical officer reviews your history, examines you and discusses the options with you." },
      { title: "Tests & treatment", description: "If needed, samples are taken in our laboratory and prescriptions are filled at our pharmacy." },
      { title: "Follow-up plan", description: "You leave with written instructions, a review date and a direct number if you have questions." },
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No. Walk-ins are welcome during outpatient hours. Booking online simply reduces your waiting time." },
      { q: "Can I see the same clinician each visit?", a: "Yes. If you have an ongoing condition, ask for your usual clinician when booking and we will do our best to match you." },
      { q: "Do you handle referrals?", a: "Yes. If your condition needs specialist review or advanced care, we prepare a referral letter and help you identify the right facility." },
    ],
    testimonial: {
      quote: "I have brought my mother here for her blood pressure reviews for two years. The team is patient and never rushes us.",
      name: "Mary Nafula",
      location: "Marachi, Busia County",
      avatar: "/assets/images/testimonials/maria.jpg",
    },
  },
  {
    slug: "maternal-child-health",
    name: "Maternal & Child Health",
    shortName: "Maternal & Child",
    tagline: "Antenatal, postnatal and child wellness care.",
    description:
      "Support through pregnancy and early childhood, including antenatal clinics, immunisation, growth monitoring and family planning.",
    overview:
      "Our maternal and child health clinic is built around continuity. Expectant mothers are followed through pregnancy and after delivery, while children receive their immunisations and growth checks on schedule. Our nurses are known for taking time to answer questions, especially for first-time parents.",
    image: "/assets/images/pediatrics/consultation.jpg",
    icon: Baby,
    highlights: ["Antenatal & postnatal clinics", "Immunisation services", "Family planning"],
    services: [
      {
        title: "Antenatal care",
        description: "Routine pregnancy reviews, blood pressure and weight monitoring, and screening tests for mother and baby.",
      },
      {
        title: "Postnatal care",
        description: "Recovery checks for the mother, newborn assessment and breastfeeding support in the first weeks.",
      },
      {
        title: "Immunisation & growth monitoring",
        description: "The full childhood immunisation schedule, vitamin A, deworming and regular weight and growth tracking.",
      },
      {
        title: "Family planning & counselling",
        description: "Confidential contraceptive advice, options and follow-up, tailored to your health and family plans.",
      },
    ],
    steps: [
      { title: "Book or walk in", description: "Antenatal and child wellness clinics run every weekday morning; bookings help us plan your visit." },
      { title: "Nurse assessment", description: "We record your vitals, review your card and discuss any concerns from your last visit." },
      { title: "Clinician review", description: "A doctor or clinical officer reviews you or your child where needed and orders any tests." },
      { title: "Guidance & next date", description: "You receive your next appointment date, records and practical advice for home." },
    ],
    faqs: [
      { q: "When should I start antenatal visits?", a: "As soon as you know you are pregnant, ideally within the first three months. Bring any previous records or test results." },
      { q: "Do you offer delivery services?", a: "We provide antenatal and postnatal care and coordinate delivery referrals with trusted facilities in Busia for higher-risk pregnancies." },
      { q: "Are immunisations free?", a: "Government-supplied childhood vaccines are offered without a vaccine charge. A small clinic fee may apply for the visit." },
    ],
    testimonial: {
      quote: "My baby's immunisations are always on schedule and the nurses explain everything in a way I understand.",
      name: "Grace Ochieng",
      location: "Nambale, Busia County",
      avatar: "/assets/images/testimonials/anne.png",
    },
  },
  {
    slug: "specialist-consultancy",
    name: "Specialist Consultancy",
    shortName: "Consultancy",
    tagline: "New branch — visiting specialists, closer to home.",
    description:
      "Our new consultancy branch brings visiting specialists to Busia for paediatric, obstetric, physician and surgical consultations.",
    overview:
      "Stirling's new Specialist Consultancy branch means fewer trips to Kisumu, Eldoret or Nairobi for a specialist opinion. Visiting consultants run scheduled clinics at our Busia premises, review your records, and agree on a plan with you and your regular clinician. This is a consultation service — any procedure that needs hospital surgery is arranged through our referral partners.",
    image: "/assets/images/doctors.jpg",
    icon: Briefcase,
    badge: "New branch",
    highlights: ["Appointment-based clinics", "Visiting specialists", "Second opinions"],
    services: [
      {
        title: "Consultant physician clinics",
        description: "Complex medical cases, poorly controlled hypertension or diabetes, and second opinions on diagnosis and treatment.",
      },
      {
        title: "Paediatric specialist reviews",
        description: "Growth concerns, recurring infections, asthma and developmental questions reviewed by a consultant paediatrician.",
      },
      {
        title: "Obstetric & gynaecology reviews",
        description: "High-risk pregnancy assessment, fertility questions and gynaecological concerns discussed in confidence.",
      },
      {
        title: "Surgical consultation & second opinion",
        description: "Assessment of surgical problems, review of imaging, and clear advice on whether an operation is needed and where.",
      },
    ],
    steps: [
      { title: "Request a slot", description: "Book online, call the consultancy line or ask your clinician to refer you. Slots are limited each week." },
      { title: "Send your records", description: "Share previous test results, scans or a referral letter so the consultant can prepare for your visit." },
      { title: "Consultation", description: "Meet the specialist at our Busia consultancy rooms for a full review and discussion of your options." },
      { title: "Shared care plan", description: "We send a summary to your regular clinician so your ongoing care stays coordinated." },
    ],
    faqs: [
      { q: "Do I need a referral?", a: "A referral helps but is not required. You can book directly if you already have records or a specific concern." },
      { q: "Will the consultant operate here?", a: "No. The consultancy branch is for assessment and planning. If surgery is needed, we help arrange it with a trusted referral facility." },
      { q: "How much does a consultation cost?", a: "Fees depend on the specialist and are confirmed when your slot is booked. SHA and private insurance assistance is available where applicable." },
    ],
    testimonial: {
      quote: "We used to travel to Kisumu for specialist reviews. Having the consultant here in Busia saves us a whole day and bus fare.",
      name: "Peter Wanyonyi",
      location: "Malaba, Busia County",
      avatar: "/assets/images/testimonials/joseph.jpg",
    },
  },
  {
    slug: "laboratory-diagnostics",
    name: "Laboratory & Diagnostics",
    shortName: "Laboratory",
    tagline: "Accurate tests, same-day results.",
    description:
      "An on-site laboratory and ultrasound service supporting every clinic, with most routine results ready the same day.",
    overview:
      "Decisions are only as good as the information behind them. Our laboratory handles routine blood, urine and infection tests on site, while our ultrasound room supports maternal reviews and abdominal assessments. Results are reviewed by a clinician and explained to you — not just handed over as a printout.",
    image: "/assets/images/services/diagnostics.png",
    icon: FlaskConical,
    highlights: ["On-site laboratory", "Ultrasound scanning", "Clinician-reviewed results"],
    services: [
      {
        title: "Blood tests",
        description: "Full blood count, blood sugar, malaria, typhoid, liver and kidney function, and other routine tests.",
      },
      {
        title: "Urine & stool analysis",
        description: "Urinalysis, pregnancy tests, stool microscopy and infection screening.",
      },
      {
        title: "Ultrasound scans",
        description: "Obstetric, pelvic and abdominal ultrasound performed by trained staff and reviewed with your clinician.",
      },
      {
        title: "ECG & vital checks",
        description: "Heart rhythm tracing and blood pressure monitoring for patients with cardiac or chronic conditions.",
      },
    ],
    steps: [
      { title: "Request or walk in", description: "Bring a clinician's request or book an outpatient consultation first if you are unsure which test you need." },
      { title: "Sample collection", description: "Our laboratory team explains the procedure and collects your sample with care and privacy." },
      { title: "Testing", description: "Samples are analysed on site and urgent results are flagged immediately to the clinical team." },
      { title: "Results explained", description: "Collect your printed results, or ask us to send them to your clinician for review and a clear explanation." },
    ],
    faqs: [
      { q: "Do I need to fast before my test?", a: "Some tests, such as fasting blood sugar and lipids, require 8–12 hours without food. Call us before coming if you are unsure." },
      { q: "How long do results take?", a: "Most routine tests are ready within a few hours. Specialised tests may be sent to a partner laboratory and take longer." },
      { q: "Can I get results on WhatsApp?", a: "With your consent, we can share results through our official WhatsApp line. We always confirm your identity first." },
    ],
    testimonial: {
      quote: "Results came the same morning, and the doctor called me to explain them. That has never happened to me before.",
      name: "Joseph Wekesa",
      location: "Butula, Busia County",
      avatar: "/assets/images/testimonials/joseph.jpg",
    },
  },
  {
    slug: "dental-care",
    name: "Dental Care",
    shortName: "Dental",
    tagline: "Gentle dental care for the whole family.",
    description:
      "Preventive and routine dental services, from cleanings and fillings to extractions and oral health advice.",
    overview:
      "Our dental clinic handles the everyday problems that keep people away from work or school: toothache, bleeding gums, stained teeth and broken fillings. We focus on prevention first, explain every procedure before it happens, and keep treatment affordable for families across Busia County.",
    image: "/assets/images/services/specialized-care.jpg",
    icon: Smile,
    highlights: ["Family dental clinic", "Pain relief focus", "Preventive advice"],
    services: [
      {
        title: "Dental check-ups",
        description: "Full oral examination, professional cleaning and personalised advice on brushing and flossing.",
      },
      {
        title: "Fillings & restorations",
        description: "Repair of cavities and damaged teeth using modern, tooth-coloured materials where suitable.",
      },
      {
        title: "Extractions & pain relief",
        description: "Safe removal of severely damaged teeth and treatment of dental pain, with clear aftercare instructions.",
      },
      {
        title: "Gum & oral health care",
        description: "Management of bleeding gums, bad breath and gum disease, plus school and workplace oral health talks.",
      },
    ],
    steps: [
      { title: "Book your visit", description: "Call or book online. Same-day slots are often available for severe toothache." },
      { title: "Dental assessment", description: "The dentist examines your teeth and gums, explains the findings and discusses costs before treatment." },
      { title: "Treatment", description: "We carry out the agreed procedure with local anaesthetic where needed and constant check-ins." },
      { title: "Aftercare", description: "You leave with simple aftercare instructions and a date for your next check-up." },
    ],
    faqs: [
      { q: "Will treatment hurt?", a: "We use local anaesthetic for procedures that may be uncomfortable and explain every step so you know what to expect." },
      { q: "How often should I visit the dentist?", a: "We recommend a check-up and cleaning every six months, or sooner if you have pain, bleeding gums or a broken tooth." },
      { q: "Do you see children?", a: "Yes. Our dental team is experienced with children and focuses on a calm, friendly first visit." },
    ],
    testimonial: {
      quote: "I came in with a toothache and left the same day pain-free. The clinic is clean and the staff are friendly.",
      name: "Alice Anyango",
      location: "Busia Town, Busia County",
      avatar: "/assets/images/testimonials/alice.jpg",
    },
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    shortName: "Pharmacy",
    tagline: "The right medicine, clearly explained.",
    description:
      "An on-site pharmacy for prescriptions, chronic medication refills and practical advice on taking medicines safely.",
    overview:
      "Our pharmacy is part of the care team, not just a counter. Every prescription is checked by a pharmacist, interactions are reviewed, and you leave knowing how and when to take each medicine. We source stock from licensed suppliers and help patients on long-term treatment keep their refills on schedule.",
    image: "/assets/images/services/treatment.jpg",
    icon: Pill,
    highlights: ["Licensed suppliers", "Medication counselling", "Chronic refills"],
    services: [
      {
        title: "Prescription dispensing",
        description: "Accurate dispensing of prescriptions from our clinicians and other licensed practitioners.",
      },
      {
        title: "Chronic medication refills",
        description: "Convenient refills for hypertension, diabetes, asthma and other long-term conditions.",
      },
      {
        title: "Medication counselling",
        description: "Clear guidance on dosage, timing, side effects and what to do if you miss a dose.",
      },
      {
        title: "Wellness & first-aid supplies",
        description: "Thermometers, blood pressure monitors, dressings and everyday family health supplies.",
      },
    ],
    steps: [
      { title: "Present your prescription", description: "Bring your prescription or clinic card to the pharmacy counter." },
      { title: "Pharmacist review", description: "We check the prescription, your allergies and any other medicines you are taking." },
      { title: "Dispensing", description: "Your medicine is prepared and labelled with clear instructions." },
      { title: "Counselling", description: "The pharmacist explains how to take it and answers your questions before you leave." },
    ],
    faqs: [
      { q: "Can I get antibiotics without a prescription?", a: "No. Antibiotics are dispensed only with a valid prescription so that the right medicine is used for the right infection." },
      { q: "Do you offer SHA or insurance support?", a: "We assist with SHA and private insurance claims where applicable. Please carry your identification and cover details." },
      { q: "Can I refill my chronic medication here?", a: "Yes. Bring your clinic card or previous prescription, and our pharmacist will confirm whether a clinician review is needed first." },
    ],
    testimonial: {
      quote: "The pharmacist took time to explain how to take my father's medication. We understood every step.",
      name: "Robert Ouma",
      location: "Funyula, Busia County",
      avatar: "/assets/images/testimonials/robert.jpg",
    },
  },
  {
    slug: "physiotherapy-rehab",
    name: "Physiotherapy & Rehabilitation",
    shortName: "Physiotherapy",
    tagline: "Move better, recover stronger.",
    description:
      "Hands-on physiotherapy for back and joint pain, sports injuries, stroke recovery and everyday mobility problems.",
    overview:
      "Physiotherapy is about getting back to the things that matter — farming, walking to the market, carrying a child or returning to work. Our physiotherapist assesses how you move, treats the cause of your pain and builds a home programme you can realistically follow.",
    image: "/assets/images/services/recovery.jpg",
    icon: Activity,
    highlights: ["One-on-one sessions", "Home exercise plans", "Rehab after injury"],
    services: [
      {
        title: "Back & neck pain",
        description: "Assessment and treatment for posture-related pain, muscle strain and long-standing back problems.",
      },
      {
        title: "Joint & mobility care",
        description: "Support for knee, shoulder and hip stiffness, arthritis and age-related mobility challenges.",
      },
      {
        title: "Post-injury rehabilitation",
        description: "Guided recovery after fractures, sprains, sports injuries and minor procedures.",
      },
      {
        title: "Stroke & neuro rehabilitation",
        description: "Strength, balance and movement retraining to help patients regain independence after a stroke.",
      },
    ],
    steps: [
      { title: "Assessment", description: "We listen to your history, assess movement and identify what is causing your pain or limitation." },
      { title: "Treatment plan", description: "You agree on realistic goals and a schedule of sessions with your physiotherapist." },
      { title: "Therapy sessions", description: "Hands-on treatment, exercises and education, adjusted as you improve." },
      { title: "Home programme", description: "Simple exercises to continue at home, with review dates to track your progress." },
    ],
    faqs: [
      { q: "Do I need a doctor's referral?", a: "A referral is helpful but not always required. You can book directly for an assessment, and we will refer you if further medical review is needed." },
      { q: "How many sessions will I need?", a: "It depends on your condition. Most patients start with 2–3 sessions a week and reduce as they improve; your therapist will discuss a plan." },
      { q: "Is physiotherapy painful?", a: "Some techniques feel uncomfortable, but treatment is adjusted to your comfort. We explain what to expect at every stage." },
    ],
    testimonial: {
      quote: "After my stroke, I could not lift my arm. The physiotherapy team has helped me get back to cooking for my family.",
      name: "Anne Atieno",
      location: "Port Victoria, Busia County",
      avatar: "/assets/images/testimonials/sophie.jpg",
    },
  },
  {
    slug: "emergency-urgent-care",
    name: "Emergency & Urgent Care",
    shortName: "Emergency",
    tagline: "24/7 triage, stabilisation and ambulance support.",
    description:
      "Round-the-clock urgent care for injuries and sudden illness, with ambulance dispatch and coordinated referrals when advanced care is needed.",
    overview:
      "Emergencies do not wait for office hours. Our urgent care team is available 24 hours a day to assess, stabilise and treat urgent problems, or to arrange safe transfer when a condition needs advanced care. We are an outpatient-focused hospital: complex surgery and intensive care are provided by our referral partners, and we stay with you through that handover.",
    image: "/assets/images/services/ambulance.jpg",
    icon: Ambulance,
    highlights: ["Open 24 hours", "Ambulance dispatch", "Referral coordination"],
    services: [
      {
        title: "24/7 triage & urgent care",
        description: "Immediate assessment of injuries, severe pain, breathing difficulties, high fever and sudden illness.",
      },
      {
        title: "Ambulance dispatch",
        description: "Ambulance support for transfers and emergencies within Busia Town and surrounding areas, subject to availability.",
      },
      {
        title: "First aid & stabilisation",
        description: "Wound care, oxygen, IV fluids and other stabilisation measures before treatment or referral.",
      },
      {
        title: "Referral coordination",
        description: "Clear communication with county and national referral facilities, plus a clinical summary for the receiving team.",
      },
    ],
    steps: [
      { title: "Call ahead", description: "Call our emergency line so the team can prepare while you travel. For life-threatening incidents, also call 999 or 112." },
      { title: "Rapid assessment", description: "On arrival, a clinician triages the patient and starts necessary treatment without unnecessary paperwork delays." },
      { title: "Stabilise & treat", description: "We provide first aid, pain relief, wound care and other urgent treatment within our scope." },
      { title: "Safe handover", description: "If advanced care is required, we arrange the referral, prepare records and coordinate transport." },
    ],
    faqs: [
      { q: "When should I call 999 instead?", a: "For life-threatening incidents such as major road crashes with multiple casualties, call Kenya's emergency numbers 999 or 112 first, then alert our team." },
      { q: "Do you perform major surgery?", a: "No. Stirling is an outpatient-focused hospital. We stabilise patients and refer complex surgical or critical care cases to trusted facilities in Busia, Kakamega, Kisumu or Eldoret." },
      { q: "Is the emergency department covered by insurance?", a: "We assist with SHA and private insurance claims where applicable. Emergency care is never delayed while cover is being confirmed." },
    ],
    testimonial: {
      quote: "They stabilised my son at midnight and arranged the ambulance to the referral hospital. They stayed in contact until we arrived.",
      name: "Sophie Awino",
      location: "Busia Town, Busia County",
      avatar: "/assets/images/testimonials/sophie.jpg",
    },
  },
];

export const getService = (slug) => services.find((service) => service.slug === slug);
export const serviceNames = services.map((service) => service.name);
export const featuredServices = services.slice(0, 8);
