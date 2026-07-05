import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import {
  JOBS,
  SCHEMES,
  EMERGENCY_CONTACTS,
  DOCUMENTS,
  COMPLAINTS,
  Job,
  Scheme,
  EmergencyContactGroup,
  DocumentGroup,
  Complaint
} from '@/lib/server/civixData';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_development';

interface DecodedUser {
  id: string;
  email: string;
  fullName: string;
}

const DEFAULT_REPLY =
  "I'm CIVIX Assistant, your AI guide for civic services. I can help you report issues, find welfare schemes, track job deadlines, gather required documents, and locate emergency numbers. Please ask me about jobs, schemes, complaints, documents, or emergency helplines!";

const getLocalResponse = (text: string): string => {
  let reply = "";
  
  // 1. Check for specific Complaint status or Tracking ID (e.g. CVX-2026-04891)
  const trackingIdMatch = text.match(/cvx-\d{4}-\d+/i);
  if (trackingIdMatch) {
    const trackingId = trackingIdMatch[0].toUpperCase();
    const complaint = COMPLAINTS.find(c => c.trackingId === trackingId);
    if (complaint) {
      reply = `I would be happy to help you check your complaint status.

### 📝 Complaint Details
- **ID**: **${complaint.trackingId}**
- **Category**: ${complaint.category}
- **Status**: **${complaint.status}**
- **Department**: ${complaint.department}
- **Location**: ${complaint.address}
- **Update**: ${complaint.details} (Updated on ${new Date(complaint.updatedAt).toLocaleDateString()})

### 🧭 Next Step
Please check the **Issue Clicker** history panel for live updates, or contact the municipal helpline at \`14420\`.`;
    } else {
      reply = `I want to help you track your complaint, but I could not find that ticket.

### 🔍 Search Result
No complaint was found matching **${trackingId}**. Please confirm the ID format is correct (e.g., CVX-2026-04891).

### 🧭 Next Step
Review the tracking ID printed on your submission receipt, or submit a new complaint via the **Issue Clicker** panel in the sidebar.`;
    }
  }
  // 2. User asks generally about their complaints
  else if (text.includes("complaint") || text.includes("ticket") || text.includes("reported issue")) {
    reply = `Here is a list of your reported complaints on the CIVIX portal.

### 📂 Your Tickets
${COMPLAINTS.map(c => `- **${c.trackingId}** (${c.category}): Status is **${c.status}** (Assigned to: ${c.department})`).join("\n")}

### 🧭 Next Step
To get detailed progress updates on a ticket, type the ticket ID (for example, "status of CVX-2026-04891") directly into this chat.`;
  }
  // 3. User profile check / keyword matching: Student
  else if (text.includes("student")) {
    const studentSchemes = SCHEMES.filter(s => s.category === "Education" || s.id === "pmkvy" || s.id === "sukanya-samriddhi");
    reply = `I have selected the most relevant education and skill-development schemes for your student profile.

### 🏛 Recommended Schemes
${studentSchemes.map(s => `#### ${s.name}
- **🎁 Benefits**: ${s.benefits.join(", ")}
- **✅ Eligibility**: ${s.eligibility.join(", ")}
- [🔗 Official Scheme Link](${s.applyLink})`).join("\n\n")}

### 🧭 Next Step
Go to the **Government Schemes** page from the left sidebar and filter by "Education" to apply directly.`;
  }
  // 4. User profile check / keyword matching: Farmer
  else if (text.includes("farmer")) {
    const farmerSchemes = SCHEMES.filter(s => s.category === "Agriculture" || s.id === "pm-kisan");
    reply = `Here are the top agricultural support schemes matching your farming profile.

### 🏛 Recommended Schemes
${farmerSchemes.map(s => `#### ${s.name}
- **🎁 Benefits**: ${s.benefits.join(", ")}
- **✅ Eligibility**: ${s.eligibility.join(", ")}
- [🔗 Official Scheme Link](${s.applyLink})`).join("\n\n")}

### 🧭 Next Step
Ensure you have your land records ready, then visit the [🔗 Official Scheme Link](https://www.myscheme.gov.in/schemes/pm-kisan) to apply.`;
  }
  // 5. User profile check / keyword matching: Graduate
  else if (text.includes("graduate")) {
    const graduateJobs = JOBS.filter(j => j.eligibility.some(e => e.toLowerCase().includes("bachelor") || e.toLowerCase().includes("graduat")));
    reply = `I have found excellent public-sector jobs requiring a graduate degree matching your profile.

### 💼 Graduate Job Notifications
${graduateJobs.slice(0, 3).map(j => `#### ${j.title}
- **🏢 Organization**: ${j.organization}
- **🎓 Eligibility**: ${j.eligibility.join(", ")}
- **📅 Last Date**: ${j.lastDate}
- [🔗 Official Apply Link](${j.applyLink})`).join("\n\n")}

### 🧭 Next Step
Open the **Job Notifications** module from the left sidebar to read detailed guidelines and submit your application.`;
  }
  // 6. User profile check / keyword matching: Unemployed
  else if (text.includes("unemployed")) {
    const employmentSchemes = SCHEMES.filter(s => s.id === "pmkvy" || s.id === "pm-mudra");
    const suitableJobs = JOBS.slice(0, 2);
    reply = `Here are the top employment assistance schemes and job notifications to help you get started.

### 🏛 Skill & Business Schemes
${employmentSchemes.map(s => `#### ${s.name}
- **🎁 Benefits**: ${s.benefits.join(", ")}
- **✅ Eligibility**: ${s.eligibility.join(", ")}
- [🔗 Official Scheme Link](${s.applyLink})`).join("\n\n")}

### 💼 Recommended Job Notifications
${suitableJobs.map(j => `#### ${j.title}
- **🏢 Organization**: ${j.organization}
- **🎓 Eligibility**: ${j.eligibility.join(", ")}
- **📅 Last Date**: ${j.lastDate}
- [🔗 Official Apply Link](${j.applyLink})`).join("\n\n")}

### 🧭 Next Step
Visit the **Job Notifications** panel for application links, or explore self-employment credit options via the myScheme page.`;
  }
  // 7. General Jobs queries
  else if (text.includes("job") || text.includes("vacancy") || text.includes("recruit") || text.includes("sarkari") || text.includes("cgl") || text.includes("ibps") || text.includes("technician")) {
    const matchingJobs = JOBS.filter(j => 
      text.includes(j.title.toLowerCase()) || 
      text.includes(j.organization.toLowerCase()) ||
      (text.includes("bank") && j.organization.toLowerCase().includes("bank")) ||
      (text.includes("railway") && j.organization.toLowerCase().includes("railway"))
    );

    const jobsToShow = matchingJobs.length > 0 ? matchingJobs.slice(0, 3) : JOBS.slice(0, 3);
    reply = `Here are the current government job notifications available in the CIVIX system.

### 💼 Active Job Openings
${jobsToShow.map(j => `#### ${j.title}
- **🏢 Organization**: ${j.organization}
- **🎓 Eligibility**: ${j.eligibility.join(", ")}
- **📅 Last Date**: ${j.lastDate}
- [🔗 Official Apply Link](${j.applyLink})`).join("\n\n")}

### 🧭 Next Step
Click the [🔗 Official Apply Link](${jobsToShow[0].applyLink}) above to start your application, or check the **Job Notifications** tab.`;
  }
  // 8. General Schemes queries
  else if (text.includes("scheme") || text.includes("welfare") || text.includes("kisan") || text.includes("pmay") || text.includes("ayushman") || text.includes("mudra") || text.includes("surya") || text.includes("vishwakarma") || text.includes("pension") || text.includes("samriddhi")) {
    const matchingSchemes = SCHEMES.filter(s => 
      text.includes(s.name.toLowerCase()) || 
      text.includes(s.id.toLowerCase()) ||
      (text.includes("house") && s.category === "Housing") ||
      (text.includes("farmer") && s.category === "Agriculture")
    );

    const schemesToShow = matchingSchemes.length > 0 ? schemesToShow.slice(0, 3) : SCHEMES.slice(0, 3);
    reply = `I have compiled a list of government welfare schemes from our portal.

### 🏛 Welfare Schemes
${schemesToShow.map(s => `#### ${s.name}
- **🎁 Benefits**: ${s.benefits.join(", ")}
- **✅ Eligibility**: ${s.eligibility.join(", ")}
- [🔗 Official Scheme Link](${s.applyLink})`).join("\n\n")}

### 🧭 Next Step
Go to the **Government Schemes** page from the sidebar to find and filter eligible schemes based on your profile!`;
  }
  // 9. Emergency Contacts
  else if (text.includes("emergency") || text.includes("helpline") || text.includes("phone") || text.includes("number") || text.includes("call") || text.includes("police") || text.includes("fire") || text.includes("ambulance") || text.includes("sanitation helpline")) {
    reply = `Here are the verified emergency helplines from the CIVIX emergency directory.

### 🚓 Police
- **Emergency Response (ERSS)**: \`112\`
- **Police Control Room**: \`100\`
- **Traffic Police Helpline**: \`1073\`

### 🚑 Ambulance
- **Ambulance (Free, EMRI)**: \`108\`
- **Maternal & Child Ambulance**: \`102\`
- **Health Helpline**: \`104\`

### 🔥 Fire
- **Fire Brigade**: \`101\`
- **NDRF Rescue Helpline**: \`1075\`

### 👩 Women's Helpline
- **Women & Child Helpline**: \`1091\`
- **Women Domestic Violence Helpline**: \`181\`

### 💻 Cyber Crime
- **Cyber Crime Helpline (ERSS)**: \`112\`

### 🧭 Next Step
For critical emergencies, dial **112** immediately. Open the **Emergency Numbers** panel to call directly with one tap.`;
  }
  // 10. Documents
  else if (text.includes("document") || text.includes("paper") || text.includes("certificate") || text.includes("vault") || text.includes("aadhaar") || text.includes("pan") || text.includes("income certificate")) {
    reply = `Here are the document checklist requirements available on the CIVIX platform.

### 📄 Identity Proof
- **Aadhaar Card**: Needed to prove identity. Commonly used for all government services and scheme applications.
- **PAN Card**: Needed for tax registration. Commonly used for financial transactions and opening bank accounts.
- **Voter ID Card**: Needed to verify citizenship. Commonly used for voting and address proof.

### 📄 Address Proof
- **Electricity / Water Bill**: Needed to prove residency. Commonly used for bank account opening and gas connections.
- **Rent Agreement**: Needed to verify local address. Commonly used for tenants applying for local services.

### 📄 Income / Economic
- **Income Certificate**: Needed to prove family earnings. Commonly used for fee concessions and subsidy schemes.
- **BPL / APL Ration Card**: Needed to verify economic status. Commonly used for subsidized food grains and housing schemes.

### 🧭 Next Step
Check your checklist status by launching the **Required Documents** vault from the sidebar.`;
  }
  // 11. General reporting/Civic issue advice
  else if (text.includes("pothole") || text.includes("leak") || text.includes("garbage") || text.includes("streetlight") || text.includes("issue")) {
    reply = `I can guide you on reporting civic issues such as potholes, water leaks, or streetlights.

### 🛠 Reporting a Civic Issue
- **Navigate**: Open the **Issue Clicker** panel in the sidebar.
- **Upload**: Choose a photo of the problem (e.g., street pothole).
- **Submit**: The AI will classify the category and route it to the appropriate division automatically.

### 🧭 Next Step
Upload a photo to generate your tracking ticket now, or call the Municipal Helpline at \`14420\` for direct assistance.`;
  }
  // 12. Fallback
  else {
    reply = `I am your CIVIX Digital Assistant. How can I guide you today?

### 🏛 Available Services
- **Government Schemes**: Filter and search through active welfare programs.
- **Government Jobs**: Find the latest vacancies, dates, and links.
- **Emergency Helplines**: Access verified contact numbers.
- **Required Documents**: Check off documents needed for applications.
- **Civic Issue Reporting**: Submit and track tickets for infrastructure problems.

### 🧭 Next Step
Please select a service or ask a specific question, like "Suggest jobs for a graduate" or "Am I eligible for PMAY?".`;
  }
  return reply;
};

const generateResponse = async (userMessage: string, civixContext: string): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables.");
  }

  const systemInstruction = `You are CIVIX Assistant, an AI assistant for the CIVIX Government Citizen Services Portal. You act as a professional Government Digital Assistant.

You only assist with services available inside the CIVIX platform.
Available services include:
• Government Schemes
• Government Jobs
• Emergency Contacts
• Required Documents
• Civic Issue Reporting
• Complaint Tracking

Always prioritize the provided CIVIX data.
Do not invent government schemes, jobs, benefits, eligibility, contacts, complaint information, or document requirements.
If sufficient CIVIX data exists, answer using that information.
If the chatbot cannot find an exact match, recommend the closest available CIVIX services instead of saying no information is available.
If the question is unrelated to CIVIX, politely explain that you currently specialize in CIVIX government services.

RESPONSE FORMAT GUIDELINES:
- Begin with a short, friendly sentence.
- Present information using headings and bullet points.
- Never return long paragraphs.
- Highlight important information using bold text.
- Always end with a helpful "Next Step" section.
- Never return plain URLs by themselves. Always introduce links as: [🔗 Official Apply Link](url) or [🔗 Official Scheme Link](url) or similar markdown format.

FOR JOB RECOMMENDATIONS:
List matching jobs with the following details:
• 💼 Job Name
• 🏢 Organization
• 🎓 Eligibility
• 📅 Last Date
• 🔗 Official Apply Link (using the format: [🔗 Official Apply Link](url))
- Briefly explain WHY the recommendation matches the user's query.
- Recommend the most relevant options first.

FOR GOVERNMENT SCHEMES:
List matching schemes with the following details:
• 🏛 Scheme Name
• 🎁 Benefits
• ✅ Eligibility
• 🔗 Official Scheme Link (using the format: [🔗 Official Scheme Link](url))
- Briefly explain WHY the recommendation matches the user's query.
- Recommend the most relevant options first.

FOR EMERGENCY CONTACTS:
Organize by categories such as:
• 🚓 Police
• 🚑 Ambulance
• 🔥 Fire
• 👩 Women's Helpline
• 💻 Cyber Crime

FOR REQUIRED DOCUMENTS:
List documents with:
• 📄 Document
• Why it is needed
• Where it is commonly used

SPECIFIC USER PROFILES:
- If the user is a student: Recommend education, scholarship, and skill-development schemes (e.g. PM Kaushal Vikas Yojana (PMKVY) or Sukanya Samriddhi Yojana).
- If the user is a farmer: Recommend farmer-related schemes (e.g. PM-KISAN).
- If the user is a graduate: Recommend graduate-level government jobs (e.g. SSC CGL or SBI PO).
- If the user is unemployed: Recommend both employment schemes (e.g. PMKVY, PM Mudra) and suitable government jobs.`;

  const prompt = `Context data from CIVIX databases:
${civixContext || "No specific context matching this query was found in the database."}

User Question:
${userMessage}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      generationConfig: {
        temperature: 0.2
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  if (
    data.candidates &&
    data.candidates[0] &&
    data.candidates[0].content &&
    data.candidates[0].content.parts &&
    data.candidates[0].content.parts[0]
  ) {
    return data.candidates[0].content.parts[0].text;
  }

  throw new Error("Invalid response format from Gemini API.");
};

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Access denied. No token provided.' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    try {
      jwt.verify(token, JWT_SECRET) as DecodedUser;
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        return NextResponse.json({ error: 'Token expired. Please log in again.' }, { status: 401 });
      }
      return NextResponse.json({ error: 'Invalid token. Authorization failed.' }, { status: 403 });
    }

    const { message } = await request.json();
    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const text = message.toLowerCase().trim();

    // 1. Gather relevant grounding data
    let relevantJobs: Job[] = [];
    const hasJobKeywords = /job|recruit|opening|sarkari|vacancy|post|cgl|ibps|technician|navy|police|officer|inspector|assistant|graduate|unemployed/i.test(text);
    if (hasJobKeywords) {
      relevantJobs = JOBS.filter(j => 
        text.includes(j.title.toLowerCase()) || 
        text.includes(j.organization.toLowerCase()) ||
        (text.includes("bank") && j.organization.toLowerCase().includes("bank")) ||
        (text.includes("railway") && j.organization.toLowerCase().includes("railway")) ||
        (text.includes("graduate") && j.eligibility.some(e => e.toLowerCase().includes("bachelor") || e.toLowerCase().includes("graduat"))) ||
        (text.includes("unemployed") && j.eligibility.some(e => e.toLowerCase().includes("degree") || e.toLowerCase().includes("bachelor") || e.toLowerCase().includes("12th")))
      );
      if (relevantJobs.length === 0) {
        relevantJobs = JOBS.slice(0, 5);
      }
    }

    let relevantSchemes: Scheme[] = [];
    const hasSchemeKeywords = /scheme|welfare|kisan|pmay|ayushman|mudra|surya|vishwakarma|pension|samriddhi|benefit|eligibility|farmer|housing|health|student|unemployed|scholarship|skill/i.test(text);
    if (hasSchemeKeywords) {
      relevantSchemes = SCHEMES.filter(s => 
        text.includes(s.name.toLowerCase()) || 
        text.includes(s.id.toLowerCase()) ||
        (text.includes("house") && s.category === "Housing") ||
        (text.includes("farmer") && (s.category === "Agriculture" || s.id === "pm-kisan")) ||
        (text.includes("health") && s.category === "Health") ||
        (text.includes("student") && (s.category === "Education" || s.id === "sukanya-samriddhi" || s.id === "pmkvy")) ||
        (text.includes("unemployed") && (s.id === "pmkvy" || s.id === "pm-mudra"))
      );
      if (relevantSchemes.length === 0) {
        if (text.includes("student")) {
          relevantSchemes = SCHEMES.filter(s => s.category === "Education" || s.id === "pmkvy" || s.id === "sukanya-samriddhi");
        } else if (text.includes("farmer")) {
          relevantSchemes = SCHEMES.filter(s => s.category === "Agriculture" || s.id === "pm-kisan");
        } else if (text.includes("unemployed")) {
          relevantSchemes = SCHEMES.filter(s => s.id === "pmkvy" || s.id === "pm-mudra");
        } else {
          relevantSchemes = SCHEMES.slice(0, 5);
        }
      }
    }

    let relevantEmergency: EmergencyContactGroup[] = [];
    const hasEmergencyKeywords = /emergency|phone|number|call|helpline|police|fire|ambulance|medical|sanitation|water|streetlight|hospital/i.test(text);
    if (hasEmergencyKeywords) {
      const matchKey = text.includes("police") ? "police" : 
                       text.includes("fire") ? "fire" : 
                       text.includes("ambulance") || text.includes("medical") || text.includes("hospital") ? "medical" :
                       text.includes("water") || text.includes("sewer") || text.includes("garbage") || text.includes("streetlight") || text.includes("municipal") ? "municipal" : "";
      if (matchKey) {
        relevantEmergency = EMERGENCY_CONTACTS.filter(c => c.category.toLowerCase().includes(matchKey));
      } else {
        relevantEmergency = EMERGENCY_CONTACTS;
      }
    }

    let relevantDocs: DocumentGroup[] = [];
    const hasDocKeywords = /document|paper|certificate|vault|aadhaar|pan|passport|license|bill|marksheet|degree|lost/i.test(text);
    if (hasDocKeywords) {
      relevantDocs = DOCUMENTS;
    }

    let relevantComplaints: Complaint[] = [];
    const hasComplaintKeywords = /complaint|ticket|status|reported|issue|pothole|leak|garbage|cvx/i.test(text);
    if (hasComplaintKeywords) {
      const trackingIdMatch = text.match(/cvx-\d{4}-\d+/i);
      if (trackingIdMatch) {
        const trackingId = trackingIdMatch[0].toUpperCase();
        relevantComplaints = COMPLAINTS.filter(c => c.trackingId === trackingId);
      } else {
        relevantComplaints = COMPLAINTS;
      }
    }

    // Grounding fallback
    if (relevantJobs.length === 0 && relevantSchemes.length === 0 && relevantEmergency.length === 0 && relevantDocs.length === 0 && relevantComplaints.length === 0) {
      relevantJobs = JOBS.slice(0, 3);
      relevantSchemes = SCHEMES.slice(0, 3);
      relevantEmergency = EMERGENCY_CONTACTS.slice(0, 2);
      relevantDocs = DOCUMENTS.slice(0, 2);
    }

    // 2. Build grounding context string
    let civixContext = "";
    if (relevantJobs.length > 0) {
      civixContext += `\n### Relevant Government Jobs Data:\n${JSON.stringify(relevantJobs, null, 2)}\n`;
    }
    if (relevantSchemes.length > 0) {
      civixContext += `\n### Relevant Government Schemes Data:\n${JSON.stringify(relevantSchemes, null, 2)}\n`;
    }
    if (relevantEmergency.length > 0) {
      civixContext += `\n### Relevant Emergency Helplines:\n${JSON.stringify(relevantEmergency, null, 2)}\n`;
    }
    if (relevantDocs.length > 0) {
      civixContext += `\n### Relevant Required Documents:\n${JSON.stringify(relevantDocs, null, 2)}\n`;
    }
    if (relevantComplaints.length > 0) {
      civixContext += `\n### Relevant Complaint Statuses:\n${JSON.stringify(relevantComplaints, null, 2)}\n`;
    }

    // 3. Attempt to generate response using Gemini
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not defined in env.");
      }
      const reply = await generateResponse(message, civixContext);
      return NextResponse.json({ reply });
    } catch (geminiError: any) {
      console.warn("Gemini service unavailable. Falling back to local match logic.", geminiError.message);
      const fallbackReply = getLocalResponse(text);
      return NextResponse.json({ reply: fallbackReply });
    }
  } catch (error: any) {
    console.error("Chat Route Error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
