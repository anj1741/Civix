export interface Job {
  title: string;
  organization: string;
  vacancies: string;
  lastDate: string;
  applyLink: string;
  eligibility: string[];
  requiredDocuments: string[];
}

export interface Scheme {
  id: string;
  name: string;
  benefits: string[];
  eligibility: string[];
  applyLink: string;
  category: "Agriculture" | "Health" | "Housing" | "Welfare" | "Education";
}

export interface EmergencyContactGroup {
  category: string;
  contacts: { agency: string; number: string }[];
}

export interface DocumentGroup {
  category: string;
  documents: string[];
}

export interface Complaint {
  trackingId: string;
  category: string;
  status: string;
  department: string;
  priority: string;
  address: string;
  updatedAt: string;
  details: string;
}

export const JOBS: Job[] = [
  {
    title: "IBPS Probationary Officer (PO) 2026",
    organization: "Institute of Banking Personnel Selection",
    vacancies: "6715",
    lastDate: "Check Official Notification",
    applyLink: "https://www.ibps.in",
    eligibility: [
      "Bachelor's Degree",
      "Age 20–30 years",
      "Age relaxation as per Government norms"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Educational Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "Valid Email ID",
      "Mobile Number"
    ]
  },
  {
    title: "CSIR Assistant Section Officer (ASO)",
    organization: "Council of Scientific & Industrial Research",
    vacancies: "100",
    lastDate: "Check Official Notification",
    applyLink: "https://employmentnews.gov.in/newemp/AllJobs.aspx?k=All",
    eligibility: [
      "Bachelor's Degree in any discipline",
      "Indian Citizen",
      "Age not exceeding 33 years"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Graduation Degree & Marksheets",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "UPSC Drugs Inspector Recruitment",
    organization: "Union Public Service Commission",
    vacancies: "186",
    lastDate: "Check Official Notification",
    applyLink: "https://upsconline.nic.in",
    eligibility: [
      "Degree in Pharmacy or Pharmaceutical Sciences or Medicine",
      "Indian Citizen",
      "Age up to 30 years"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Pharmacy/Medicine Degree Certificate",
      "Experience Certificate (if required)",
      "Passport Size Photograph",
      "Signature",
      "Valid Email ID",
      "Mobile Number"
    ]
  },
  {
    title: "AIIMS CRE Group B & C Recruitment",
    organization: "All India Institute of Medical Sciences",
    vacancies: "1484",
    lastDate: "Check Official Notification",
    applyLink: "https://rrp.aiimsexams.ac.in",
    eligibility: [
      "Qualification varies according to the advertised post",
      "Age 18–35 years (varies by post)"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Relevant Educational & Skill Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "PwD Certificate (if applicable)"
    ]
  },
  {
    title: "NBEMS Recruitment",
    organization: "National Board of Examinations in Medical Sciences",
    vacancies: "53",
    lastDate: "Check Official Notification",
    applyLink: "https://natboard.edu.in",
    eligibility: [
      "Bachelor's Degree or Diploma (depending on post)",
      "Indian Citizen",
      "Age up to 27 years"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Graduation/Diploma Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "Telangana Police Recruitment",
    organization: "TSLPRB",
    vacancies: "5000",
    lastDate: "Notification Awaited",
    applyLink: "https://www.tslprb.in",
    eligibility: [
      "Intermediate (12th Pass) or Graduation",
      "Local candidate of Telangana State",
      "Meets prescribed physical standards"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "SSC & Intermediate/Degree Certificates",
      "Residence/Study Certificate (Telangana)",
      "Passport Size Photograph",
      "Signature",
      "Community Certificate (for reservation)"
    ]
  },
  {
    title: "SSC Combined Graduate Level (CGL) 2026",
    organization: "Staff Selection Commission",
    vacancies: "12256",
    lastDate: "Check Official Notification",
    applyLink: "https://ssc.gov.in",
    eligibility: [
      "Bachelor's Degree",
      "Indian Citizen",
      "Age as per SSC notification"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Educational Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "Valid Email ID",
      "Mobile Number"
    ]
  },
  {
    title: "SBI Probationary Officer (PO) 2026",
    organization: "State Bank of India",
    vacancies: "1500",
    lastDate: "Check Official Notification",
    applyLink: "https://sbi.co.in/web/careers",
    eligibility: [
      "Graduation in any discipline",
      "Age 21–30 years",
      "Indian Citizen"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Graduation Degree Certificate",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "Valid Email ID",
      "Mobile Number"
    ]
  },
  {
    title: "RRB Technician Recruitment 2026",
    organization: "Railway Recruitment Board",
    vacancies: "6557",
    lastDate: "29 July 2026",
    applyLink: "https://www.rrbapply.gov.in",
    eligibility: [
      "ITI / Diploma / Engineering Degree (depending on post)",
      "Indian Citizen",
      "Age 18–36 years (depending on grade)"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Matriculation & ITI/Diploma/Degree Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "Valid Email ID",
      "Mobile Number"
    ]
  },
  {
    title: "Bank of India Credit Officer Recruitment",
    organization: "Bank of India",
    vacancies: "779",
    lastDate: "20 July 2026",
    applyLink: "https://bankofindia.co.in/career",
    eligibility: [
      "Graduation in any discipline & MBA/PGDBM/CA (preferred)",
      "Age 23–32 years",
      "Indian Citizen"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Degree & Professional Qualification Certificates",
      "Experience Certificate (if applicable)",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "Indian Navy SSC Officer Recruitment",
    organization: "Indian Navy",
    vacancies: "275",
    lastDate: "27 July 2026",
    applyLink: "https://www.joinindiannavy.gov.in",
    eligibility: [
      "B.E. / B.Tech or Post Graduation with minimum 60% marks",
      "Gender & Age limit as per Navy norms",
      "Meets prescribed physical & medical standards"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "B.E. / B.Tech / PG Degree Certificates & Marksheets",
      "Passport Size Photograph",
      "Signature",
      "NCC Certificate (if applicable)"
    ]
  },
  {
    title: "UPPSC PCS Pre Examination 2026",
    organization: "Uttar Pradesh Public Service Commission",
    vacancies: "Various",
    lastDate: "27 July 2026",
    applyLink: "https://uppsc.up.nic.in",
    eligibility: [
      "Bachelor's Degree",
      "Indian Citizen",
      "Age 21–40 years"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Graduation Degree Certificate",
      "Domicile Certificate (for UP reservation benefits)",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "Rajasthan CET Senior Secondary 2026",
    organization: "RSMSSB",
    vacancies: "Various",
    lastDate: "23 July 2026",
    applyLink: "https://rsmssb.rajasthan.gov.in",
    eligibility: [
      "12th Pass (Senior Secondary) from a recognized board",
      "Age 18–40 years",
      "Domicile of Rajasthan (for reservation benefits)"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "10th & 12th Class Marksheets",
      "Domicile Certificate (Rajasthan)",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "BPSSC Company Commander Recruitment",
    organization: "Bihar Police Subordinate Services Commission",
    vacancies: "65",
    lastDate: "30 July 2026",
    applyLink: "https://bpssc.bihar.gov.in",
    eligibility: [
      "Graduation or equivalent from recognized university",
      "Age 20–37 years (Male), 20–40 years (Female)",
      "Physical eligibility standards of BPSSC"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Graduation Certificate & Marksheets",
      "Physical Fitness Certificate",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "UP Anganwadi Worker Recruitment",
    organization: "Government of Uttar Pradesh",
    vacancies: "1160",
    lastDate: "Check Official Notification",
    applyLink: "https://upanganwadibharti.in",
    eligibility: [
      "12th Pass (Intermediate) or equivalent",
      "Only female candidates residing in the respective gram sabha/ward",
      "Age 18–35 years"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Intermediate (12th) Marksheet & Certificate",
      "Domicile & Income Certificate",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)"
    ]
  },
  {
    title: "RRB Technician Grade I & III",
    organization: "Railway Recruitment Board",
    vacancies: "6565",
    lastDate: "Check Official Notification",
    applyLink: "https://www.rrbapply.gov.in",
    eligibility: [
      "ITI / Diploma / Engineering Degree (depending on post)",
      "Indian Citizen",
      "Age 18–36 years (Grade I), 18–33 years (Grade III)"
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Matriculation & ITI/Diploma/Degree Certificates",
      "Passport Size Photograph",
      "Signature",
      "Category Certificate (if applicable)",
      "Valid Email ID",
      "Mobile Number"
    ]
  }
];

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    name: "PM Kisan Samman Nidhi (PM-KISAN)",
    benefits: [
      "₹6,000 annual income support",
      "Direct Benefit Transfer",
      "Financial support for farmers"
    ],
    eligibility: [
      "Small and marginal farmers",
      "Indian citizen",
      "Must own cultivable land"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/pm-kisan",
    category: "Agriculture"
  },
  {
    id: "pm-jay",
    name: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
    benefits: [
      "Health insurance up to ₹5 lakh per family",
      "Cashless hospitalization",
      "Nationwide hospital coverage"
    ],
    eligibility: [
      "Eligible SECC beneficiary families",
      "Indian citizen"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/ab-pm-jay",
    category: "Health"
  },
  {
    id: "pmay-u",
    name: "Pradhan Mantri Awas Yojana (Urban)",
    benefits: [
      "Housing assistance",
      "Interest subsidy",
      "Affordable housing support"
    ],
    eligibility: [
      "EWS/LIG/MIG categories",
      "No permanent house ownership"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/pmay-u",
    category: "Housing"
  },
  {
    id: "pmay-g",
    name: "Pradhan Mantri Awas Yojana (Gramin)",
    benefits: [
      "Financial assistance for rural housing",
      "Direct transfer of funds"
    ],
    eligibility: [
      "Rural households without pucca houses"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/pmay-g",
    category: "Housing"
  },
  {
    id: "pm-vishwakarma",
    name: "PM Vishwakarma",
    benefits: [
      "Skill training",
      "Toolkit incentive",
      "Collateral-free loans",
      "Digital incentives"
    ],
    eligibility: [
      "Traditional artisans and craftspeople",
      "Indian citizen"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/pm-vishwakarma",
    category: "Welfare"
  },
  {
    id: "pm-surya-ghar",
    name: "PM Surya Ghar Muft Bijli Yojana",
    benefits: [
      "Rooftop solar subsidy",
      "Up to 300 units free electricity",
      "Reduced electricity bills"
    ],
    eligibility: [
      "Indian households",
      "Rooftop ownership"
    ],
    applyLink: "https://www.myscheme.gov.in/schemes/pm-surya-ghar-muft-bijli-yojana",
    category: "Welfare"
  },
  {
    id: "sukanya-samriddhi",
    name: "Sukanya Samriddhi Yojana",
    benefits: [
      "High interest savings",
      "Tax benefits",
      "Girl child financial security"
    ],
    eligibility: [
      "Girl child below 10 years",
      "Indian citizen"
    ],
    applyLink: "https://www.myscheme.gov.in/find-scheme",
    category: "Welfare"
  },
  {
    id: "atal-pension",
    name: "Atal Pension Yojana",
    benefits: [
      "Guaranteed monthly pension",
      "Retirement security"
    ],
    eligibility: [
      "Age 18–40 years",
      "Bank account holder"
    ],
    applyLink: "https://www.myscheme.gov.in/find-scheme",
    category: "Welfare"
  },
  {
    id: "pm-mudra",
    name: "PM Mudra Yojana",
    benefits: [
      "Business loan",
      "No collateral",
      "MSME support"
    ],
    eligibility: [
      "Small business owners",
      "Entrepreneurs"
    ],
    applyLink: "https://www.myscheme.gov.in/find-scheme",
    category: "Welfare"
  },
  {
    id: "pmkvy",
    name: "PM Kaushal Vikas Yojana",
    benefits: [
      "Free skill training",
      "Certification",
      "Employment assistance"
    ],
    eligibility: [
      "Indian youth",
      "Skill development seekers"
    ],
    applyLink: "https://www.myscheme.gov.in/find-scheme",
    category: "Education"
  }
];

export const EMERGENCY_CONTACTS: EmergencyContactGroup[] = [
  {
    category: "Police / Law Enforcement",
    contacts: [
      { agency: "Emergency Response (ERSS)", number: "112" },
      { agency: "Police Control Room", number: "100" },
      { agency: "Traffic Police Helpline", number: "1073" },
      { agency: "Women & Child Helpline", number: "1091" },
      { agency: "Anti-Terror Squad Tip-line", number: "1090" }
    ]
  },
  {
    category: "Fire & Disaster",
    contacts: [
      { agency: "Fire Brigade", number: "101" },
      { agency: "NDRF Rescue Helpline", number: "1075" },
      { agency: "Disaster Management", number: "1077" },
      { agency: "Civil Defence Control", number: "1078" }
    ]
  },
  {
    category: "Medical & Health",
    contacts: [
      { agency: "Ambulance (Free, EMRI)", number: "108" },
      { agency: "Maternal & Child Ambulance", number: "102" },
      { agency: "Health Helpline", number: "104" },
      { agency: "Kiran Mental Health Helpline", number: "1800-120-820030" },
      { agency: "Blood Bank Helpline", number: "1910" }
    ]
  },
  {
    category: "Municipal Services",
    contacts: [
      { agency: "Municipal Corporation Helpline", number: "14420" },
      { agency: "Water Supply / Sewer Complaints", number: "1533" },
      { agency: "Streetlight Fault Reporting", number: "1913" },
      { agency: "Garbage & Sanitation", number: "311" }
    ]
  },
  {
    category: "Child & Senior Welfare",
    contacts: [
      { agency: "Childline (Children in need)", number: "1098" },
      { agency: "Senior Citizens Helpline", number: "14567" },
      { agency: "Women Helpline (Domestic Violence)", number: "181" },
      { agency: "Missing Children Bureau", number: "1094" }
    ]
  },
  {
    category: "Transport & Road",
    contacts: [
      { agency: "Highway Patrol", number: "103" },
      { agency: "Road Accident Emergency", number: "112" },
      { agency: "Towing & Vehicle Recovery", number: "1073" },
      { agency: "Railway Enquiry", number: "139" }
    ]
  }
];

export const DOCUMENTS: DocumentGroup[] = [
  {
    category: "Identity Proof",
    documents: ["Aadhaar Card", "PAN Card", "Voter ID Card", "Passport", "Driving License"]
  },
  {
    category: "Address Proof",
    documents: ["Aadhaar Card", "Electricity / Water Bill", "Bank Passbook", "Rent Agreement", "Property Tax Receipt"]
  },
  {
    category: "Income / Economic",
    documents: ["Income Certificate", "BPL / APL Ration Card", "EWS / OBC / SC / ST Certificate", "Latest ITR / Form 16", "Bank Statement (6 months)"]
  },
  {
    category: "Education",
    documents: ["Class 10 Marksheet", "Class 12 Marksheet", "Graduation Degree", "Migration Certificate", "Caste-based Scholarship Docs"]
  },
  {
    category: "Housing Schemes",
    documents: ["No Ownership Certificate", "Site Plan / Building Plan", "NOC from Housing Board", "Allotment Letter", "Affidavit on Stamp Paper"]
  },
  {
    category: "Employment",
    documents: ["Experience Certificates", "NOC from Current Employer", "Character Certificate", "Medical Fitness Certificate", "Police Verification Report"]
  }
];

export const COMPLAINTS: Complaint[] = [
  {
    trackingId: "CVX-2026-04891",
    category: "Pothole / Road",
    status: "Under Investigation",
    department: "Municipal Corporation — Roads Division",
    priority: "Medium",
    address: "Sector 14, RK Puram, New Delhi — 110022",
    updatedAt: "2026-07-04T12:00:00Z",
    details: "AI auto-classified from photo upload. Dispatched to repair crew."
  },
  {
    trackingId: "CVX-2026-03712",
    category: "Garbage / Sanitation",
    status: "Resolved",
    department: "Municipal Corporation — Sanitation Division",
    priority: "Low",
    address: "Main Market, Sector 14, RK Puram, New Delhi",
    updatedAt: "2026-07-01T15:30:00Z",
    details: "Garbage cleared and spot cleaned by sanitary inspectors."
  }
];
