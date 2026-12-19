export const CLINIC = {
  name: 'The Upper Limb Clinic',
  shortName: 'TULC',
  tagline: 'Consultant-led Shoulder, Elbow, Wrist & Hand Care in Glasgow',
  domain: 'www.theupperlimbclinic.co.uk',
  bookingUrl: 'https://www.circlehealthgroup.co.uk/online-booking?consultant=C7036933',
  doctifyProfileUrl: 'https://www.doctify.com/uk/specialist/david-shields',
  images: {
    headshot: '/images/david-shields-headshot.jpg',
    qeuh: '/images/david-shields-qeuh.jpg',
    bissLecture: '/images/biss-2026-lecture.jpg',
    bissPodium: '/images/biss-2026-podium.jpg',
    bissFounder: '/images/biss-2026-founder.jpg',
    bissSpeaking: '/images/biss-2026-speaking.jpg',
  },
  leadClinician: {
    name: 'Mr. David Shields',
    qualifications: 'MBChB, DipMedEd, MSc, PhD, FRCS (Tr & Orth)',
    title: 'Consultant Trauma & Orthopaedic Surgeon',
    subspecialty: 'Specialist in Shoulder, Elbow, Wrist & Hand Surgery',
    nhsRole: 'Consultant Orthopaedic Surgeon, Queen Elizabeth University Hospital, Glasgow',
    academicRole: 'Honorary Clinical Associate Professor, University of Glasgow',
    editorialRole: 'Editor, McRae’s Orthopaedic Textbook',
    summitRole: 'Founder, British International Shoulder Summit (BISS)',
    degrees: [
      'MBChB — University of Glasgow (2009)',
      'PhD in Biomedical Engineering — University of Glasgow',
      'MSc in Trauma Surgery — Swansea University',
      'Diploma in Medical Education — University of Dundee',
      'FRCS (Trauma & Orthopaedics)',
    ],
    fellowships: [
      {
        location: 'Bern, Switzerland',
        detail: 'AO Trauma International Fellowship',
      },
      {
        location: 'Wrightington, UK',
        detail: 'Specialist Upper Limb Unit Fellowship',
      },
      {
        location: 'Sheffield, UK',
        detail: 'Trauma & Limb Reconstruction Fellowship',
      },
    ],
    memberships: [
      { abbr: 'BESS', name: 'British Elbow & Shoulder Society' },
      { abbr: 'OTS', name: 'Orthopaedic Trauma Society' },
      { abbr: 'BAJIS', name: 'Bone & Joint Infection Society (Executive Committee)' },
      { abbr: 'BLRS', name: 'British Limb Reconstruction Society (Research Sub-Committee)' },
    ],
    bioSummary:
      'Mr. David Shields is a triple fellowship-trained Consultant Trauma & Orthopaedic Surgeon specialising exclusively in conditions of the shoulder, elbow, wrist, and hand. Holding a PhD in Biomedical Engineering, serving as Editor of McRae’s Orthopaedic Textbook, and Founder of the British International Shoulder Summit (BISS), he combines academic rigour and modern surgical precision with clear, unhurried patient care.',
  },
  fees: [
    {
      item: 'New Patient Consultation',
      price: '£220',
      notes: 'Comprehensive consultant assessment, clinical examination, and personalised management plan.',
    },
    {
      item: 'Follow-Up Consultation',
      price: '£150',
      notes: 'Review of diagnostic imaging (MRI, ultrasound, X-ray), treatment progress, or post-operative recovery.',
    },
    {
      item: 'In-Clinic Injection',
      price: '£100',
      notes: 'Consultant fee for in-clinic injection (plus applicable Ross Hall Hospital facility/drug fees).',
    },
  ],
  research: {
    overview:
      'As Honorary Clinical Associate Professor at the University of Glasgow, Mr. David Shields leads an active research group supervising PhD and Master’s students, research associates, and clinical research fellows across upper limb surgery, orthopaedic biomaterials, and bone & joint infection prevention.',
    themes: [
      {
        title: 'Shoulder Arthroplasty & Complex Reconstruction',
        detail:
          'Clinical outcomes, bone defect reconstruction, and national arthroplasty trends in primary and revision shoulder surgery.',
      },
      {
        title: 'Orthopaedic Biomaterials & Infection Prevention',
        detail:
          'Biomedical engineering collaborations targeting antimicrobial implant surfaces and evidence-based management of bone and joint infections.',
      },
      {
        title: 'Upper Limb Trauma & Sports Injuries',
        detail:
          'Improving return-to-sport and functional recovery following proximal humeral fractures, complex elbow trauma, and shoulder instability.',
      },
    ],
    funders: [
      'Medical Research Council (MRC)',
      'Engineering and Physical Sciences Research Council (EPSRC)',
      'Medical Research Scotland',
    ],
    leadership: [
      'Founder — British International Shoulder Summit (BISS)',
      'Editor — McRae’s Orthopaedic Textbook',
      'Honorary Clinical Associate Professor — University of Glasgow',
      'Executive Committee Member — Bone & Joint Infection Society (BAJIS)',
    ],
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
  clinicalStats: [
    { value: '3×', label: 'Specialist Fellowships', detail: 'Bern · Wrightington · Sheffield' },
    { value: 'PhD', label: 'Biomedical Engineering', detail: 'University of Glasgow' },
    { value: 'BISS', label: 'Summit Founder', detail: 'British Int. Shoulder Summit' },
    { value: '100%', label: 'Consultant-Led', detail: 'Direct care at Ross Hall Hospital' },
  ],
  jointFinder: [
    {
      id: 'shoulder',
      label: 'Shoulder',
      headline: 'Shoulder Pain, Weakness or Instability',
      intro: 'Select the symptom closest to what you are experiencing to explore likely causes, scans, and treatment pathways.',
      symptoms: [
        {
          symptom: 'Night pain & weakness lifting the arm',
          likelyCondition: 'Rotator Cuff Tear / Impingement',
          href: '/conditions/rotator-cuff-tear',
          rehabHref: '/rehabilitation/rotator-cuff-repair-protocol',
          typicalNextStep: 'Clinical exam + Ultrasound or MRI; physiotherapy, injection, or keyhole repair.',
        },
        {
          symptom: 'Progressive stiffness in all directions',
          likelyCondition: 'Frozen Shoulder (Adhesive Capsulitis)',
          href: '/conditions/frozen-shoulder',
          rehabHref: '/rehabilitation',
          typicalNextStep: 'Plain X-ray + ultrasound-guided steroid injection or hydrodilatation.',
        },
        {
          symptom: 'Dislocation, slipping, or sports injury',
          likelyCondition: 'Shoulder Instability & Labral Tear',
          href: '/conditions/shoulder-instability',
          rehabHref: '/rehabilitation/shoulder-stabilisation-protocol',
          typicalNextStep: 'MRI arthrogram / 3D CT; specialist rehab, Bankart repair, or Latarjet.',
        },
        {
          symptom: 'Deep grinding ache & loss of rotation',
          likelyCondition: 'Shoulder Osteoarthritis',
          href: '/conditions/shoulder-arthritis',
          rehabHref: '/rehabilitation/shoulder-replacement-protocol',
          typicalNextStep: 'X-ray & 3D CT planning; injections or Anatomic / Reverse Shoulder Replacement.',
        },
      ],
    },
    {
      id: 'elbow',
      label: 'Elbow',
      headline: 'Elbow Tendon Pain, Stiffness or Nerve Tingling',
      intro: 'Most elbow overload injuries settle with targeted loading programmes; nerve entrapment benefits from timely assessment.',
      symptoms: [
        {
          symptom: 'Outer or inner elbow pain when gripping',
          likelyCondition: 'Tennis / Golfer’s Elbow',
          href: '/conditions/tennis-golfers-elbow',
          rehabHref: '/rehabilitation',
          typicalNextStep: 'Eccentric physiotherapy, bracing, or targeted ultrasound-guided intervention.',
        },
        {
          symptom: 'Pins & needles in ring and little fingers',
          likelyCondition: 'Cubital Tunnel Syndrome (Ulnar Nerve)',
          href: '/conditions/cubital-tunnel-syndrome',
          rehabHref: '/rehabilitation',
          typicalNextStep: 'Night splinting, nerve conduction studies, or day-case ulnar nerve release.',
        },
        {
          symptom: 'Post-traumatic stiffness or locking',
          likelyCondition: 'Elbow Arthritis / Fracture Sequelae',
          href: '/procedures',
          rehabHref: '/rehabilitation',
          typicalNextStep: 'CT assessment & keyhole elbow arthroscopy or reconstruction.',
        },
      ],
    },
    {
      id: 'wrist-hand',
      label: 'Wrist & Hand',
      headline: 'Hand Numbness, Catching Fingers or Cords',
      intro: 'Many wrist and hand procedures are performed comfortably as wide-awake local anaesthetic day cases.',
      symptoms: [
        {
          symptom: 'Waking at night with numb thumb & index fingers',
          likelyCondition: 'Carpal Tunnel Syndrome',
          href: '/conditions/carpal-tunnel-syndrome',
          rehabHref: '/procedures/carpal-tunnel-release',
          typicalNextStep: 'Night wrist splint, steroid injection, or 15-minute local anaesthetic release.',
        },
        {
          symptom: 'Palm nodules pulling fingers into a bend',
          likelyCondition: 'Dupuytren’s Disease',
          href: '/conditions/dupuytrens-disease',
          rehabHref: '/conditions/dupuytrens-disease',
          typicalNextStep: 'Observation when mild; needle fasciotomy or fasciectomy for contracture.',
        },
        {
          symptom: 'Painful clicking or locking of a finger/thumb',
          likelyCondition: 'Trigger Finger / De Quervain’s',
          href: '/conditions/dupuytrens-disease',
          rehabHref: '/procedures/ultrasound-guided-injections',
          typicalNextStep: 'Targeted steroid injection or simple day-case pulley release.',
        },
      ],
    },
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
      question: 'How do I make an appointment?',
      answer:
        'Face-to-face appointments at Ross Hall Hospital can be booked directly online via the Circle Health Group booking portal, or by emailing info@theupperlimbclinic.co.uk or Medical Secretary Catherine Garcia at catherine@theupperlimbclinic.co.uk.',
    },
    {
      question: 'What happens at a face-to-face vs. virtual (telemedicine) appointment?',
      answer:
        'Face-to-face appointments at Ross Hall Hospital allow you to share how your symptoms impact daily life, undergo a full physical examination, and access same-day imaging such as X-ray (or occasionally ultrasound). Virtual / telemedicine consultations offer timely, convenient video assessment; while physical examination nuances and same-day scans require an in-person follow-up, telemedicine is ideal for initial discussions or remote reviews.',
    },
    {
      question: 'What further investigations might I need?',
      answer:
        'Commonly patients require an X-ray, ultrasound, or MRI scan. If a recent X-ray is not already available, one can usually be accommodated on the day of your Ross Hall clinic visit. MRI and ultrasound scans are scheduled promptly and reviewed together at a follow-up consultation.',
    },
    {
      question: 'Do I need a GP referral to book an appointment?',
      answer:
        'Self-paying patients do not require a GP referral and can book directly online via Ross Hall Hospital or by contacting our clinic team. If you are using private medical insurance, most insurers ask for a GP or physiotherapist referral and a pre-authorisation code prior to your consultation.',
    },
    {
      question: 'Which private medical insurers are recognised, and what are self-pay fees?',
      answer:
        'Mr. Shields is recognised by major UK private health insurers including Bupa, AXA Health, Aviva, Vitality, WPA, and Cigna (please obtain pre-authorisation in advance). For self-pay outpatient consultations: New Patient Consultation £220, Follow-Up Consultation £150, and In-Clinic Injection £100 (plus hospital fee).',
    },
    {
      question: 'Will I automatically need surgery?',
      answer:
        'No. The majority of upper limb conditions can be managed effectively without surgery using targeted physiotherapy, activity modification, or image-guided injections. Surgery is only recommended when non-operative options are unlikely to resolve your symptoms or when early repair offers the best functional outcome.',
    },
  ],
};
