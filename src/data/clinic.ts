export const CLINIC = {
  name: 'The Upper Limb Clinic',
  shortName: 'TULC',
  tagline: 'Consultant-led Shoulder, Elbow, Wrist & Hand Care in Glasgow',
  domain: 'www.theupperlimbclinic.co.uk',
  leadClinician: {
    name: 'Mr. David Shields',
    qualifications: 'MBChB, MSc, FRCS (Tr & Orth)',
    title: 'Consultant Trauma & Orthopaedic Surgeon',
    subspecialty: 'Specialist in Shoulder, Elbow, Wrist & Hand Surgery',
    nhsRole: 'Consultant Orthopaedic Surgeon, Queen Elizabeth University Hospital, Glasgow',
    academicRole: 'Honorary Clinical Associate Professor, University of Glasgow',
    fellowships: [
      {
        location: 'Bern, Switzerland',
        detail: 'International Upper Limb & Shoulder Reconstruction Fellowship',
      },
      {
        location: 'Wrightington, UK',
        detail: 'Specialist Upper Limb Unit Fellowship',
      },
      {
        location: 'Sheffield, UK',
        detail: 'Shoulder & Elbow Surgery Fellowship',
      },
    ],
    bioSummary:
      'Mr. David Shields is a triple fellowship-trained Consultant Trauma & Orthopaedic Surgeon specialising exclusively in conditions of the shoulder, elbow, wrist, and hand. Combining evidence-based surgical precision with clear, unhurried patient communication, he provides consultant-led care from initial diagnosis through to full rehabilitation.',
  },
  location: {
    hospital: 'Ross Hall Hospital',
    group: 'Circle Health Group',
    addressLine1: '221 Crookston Road',
    city: 'Glasgow',
    postcode: 'G52 3NQ',
    country: 'United Kingdom',
    mapsUrl: 'https://maps.google.com/?q=Ross+Hall+Hospital+221+Crookston+Road+Glasgow+G52+3NQ',
  },
  contact: {
    phoneDisplay: '+44 7822 018648',
    phoneHref: 'tel:+447822018648',
    whatsappHref: 'https://wa.me/447822018648',
    email: 'info@theupperlimbclinic.co.uk',
    secretaryName: 'Catherine Garcia',
    secretaryRole: 'Medical Secretary',
    secretaryEmail: 'catherine@theupperlimbclinic.co.uk',
  },
  insurers: [
    'Bupa',
    'AXA Health',
    'Aviva',
    'Vitality',
    'WPA',
    'Cigna',
    'Healix',
    'Self-Pay Welcome',
  ],
  symptomPathways: [
    {
      title: 'Persistent Shoulder Pain',
      description:
        'Night pain, difficulty lifting the arm, or aching over the outer shoulder — often linked to rotator cuff pathology, impingement, or frozen shoulder.',
      href: '/conditions?region=shoulder',
      tag: 'Shoulder',
    },
    {
      title: 'Sports & Instability Injuries',
      description:
        'Dislocations, labral tears, AC joint separations, and acute tendon ruptures affecting return to sport or physical work.',
      href: '/conditions/shoulder-instability',
      tag: 'Sports & Trauma',
    },
    {
      title: 'Elbow Pain & Nerve Symptoms',
      description:
        'Tennis or golfer’s elbow, joint stiffness, or tingling in the ring and little fingers from cubital tunnel compression.',
      href: '/conditions?region=elbow',
      tag: 'Elbow',
    },
    {
      title: 'Wrist & Hand Conditions',
      description:
        'Numbness in the hand at night (carpal tunnel), catching fingers (trigger finger), or Dupuytren’s contracture.',
      href: '/conditions?region=wrist-hand',
      tag: 'Wrist & Hand',
    },
  ],
  patientJourney: [
    {
      step: '01',
      title: 'Consultant Assessment',
      description:
        'Unhurried clinical examination and detailed history with Mr. David Shields at Ross Hall Hospital — no delegation to junior staff.',
    },
    {
      step: '02',
      title: 'Targeted Diagnostics',
      description:
        'Rapid access to on-site digital X-ray, ultrasound, MRI, CT, and nerve conduction studies where clinically indicated.',
    },
    {
      step: '03',
      title: 'Tailored Treatment Plan',
      description:
        'Clear discussion of all evidence-based options — from specialist physiotherapy and ultrasound-guided injections to arthroscopic or open surgery.',
    },
    {
      step: '04',
      title: 'Structured Rehabilitation',
      description:
        'Protocol-driven recovery shared directly with your physiotherapist, with clear milestones and consultant follow-up.',
    },
  ],
  faqs: [
    {
      question: 'Do I need a GP referral to book an appointment?',
      answer:
        'Self-paying patients do not require a GP referral and can book directly via our clinic contact details. If you are using private medical insurance, most insurers ask for a GP or physiotherapist referral and a pre-authorisation code prior to your consultation.',
    },
    {
      question: 'Which private medical insurers are recognised?',
      answer:
        'Mr. David Shields is recognised by all major UK private medical insurers, including Bupa, AXA Health, Aviva, Vitality, WPA, and Cigna. Please confirm your policy coverage and obtain an authorisation code before attending.',
    },
    {
      question: 'What should I bring to my first consultation?',
      answer:
        'Please bring any relevant clinic letters, a list of current medications, your insurance pre-authorisation details (if insured), and comfortable loose-fitting clothing so the shoulder, elbow, or hand can be examined easily. If you have had previous X-rays or MRI scans at another hospital, let our secretary know in advance so we can request the images.',
    },
    {
      question: 'Will I automatically need surgery?',
      answer:
        'No. The majority of upper limb conditions can be managed effectively without surgery using targeted physiotherapy, activity modification, or image-guided injections. Surgery is only recommended when non-operative options are unlikely to resolve your symptoms or when early repair offers the best functional outcome.',
    },
    {
      question: 'Can my physiotherapist access my post-operative rehabilitation protocol?',
      answer:
        'Yes. All of our standard post-operative and non-operative rehabilitation protocols are freely available in the Rehabilitation section of this website and are print-ready for you and your physiotherapist.',
    },
  ],
};
