export interface GovernmentScheme {
  id: string;
  name: string;
  benefits: string[];
  eligibility: string[];
  applyLink: string;
  category: "Welfare" | "Health" | "Education" | "Housing" | "Agriculture";
}

export const SCHEMES_DATA: GovernmentScheme[] = [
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
