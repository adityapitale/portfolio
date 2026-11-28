// Aditya Pitale - Portfolio Data Configuration
// Edit this file to update the content displayed on the website.

const portfolioData = {
  profile: {
    name: "Aditya Pitale",
    title: "Cyber Security Specialist & Computer Science Student",
    tagline: "Exploring cybersecurity, digital forensics, and secure infrastructure.",
    university: "MIT ADT University, Pune (2023-2027)",
    specialization: "Cyber Security",
    email: "pitaleaditya1212@gmail.com",
    phone: "+91 9422633829",
    github: "https://github.com/AdityaPitale",
    linkedin: "https://www.linkedin.com/in/aditya-pitale-964b88290/",
    resumeUrl: "assets/resume.pdf", // Path to your resume PDF
    location: "Pune, India",
    web3FormsKey: "f7ba6205-5be4-48f8-bfe8-fd5d4e9e4c9f" // Go to https://web3forms.com to get your free key and paste it here
  },
  
  skills: [
    {
      category: "Languages",
      icon: "code",
      items: ["Python", "SQL"]
    },
    {
      category: "Web Technologies",
      icon: "globe",
      items: ["HTML", "CSS", "Flask", "FastAPI", "REST APIs"]
    },
    {
      category: "Cybersecurity Tools",
      icon: "shield-alert",
      items: ["Burp Suite", "Splunk", "Wireshark", "Nmap", "Metasploit", "FTK Imager", "Autopsy"]
    },
    {
      category: "Security Domains",
      icon: "shield-check",
      items: [
        "Threat Detection",
        "Network Security",
        "Web Application Security",
        "Vulnerability Assessment",
        "Incident Response",
        "Digital Forensics",
        "Cryptography"
      ]
    },
    {
      category: "Cloud & Identity",
      icon: "cloud",
      items: [
        "AWS",
        "Microsoft Azure",
        "Cloud Security",
        "IAM",
        "Access Control",
        "Cloud Fundamentals"
      ]
    },
    {
      category: "AI & Data",
      icon: "cpu",
      items: [
        "Machine Learning (Basics)",
        "Data Analysis",
        "Matplotlib",
        "SQL",
        "Security Analytics"
      ]
    },
    {
      category: "Platforms & Databases",
      icon: "database",
      items: ["Linux", "Windows", "MySQL", "PostgreSQL", "Firebase"]
    },
    {
      category: "Core Foundations",
      icon: "layers",
      items: [
        "Computer Networks",
        "Operating Systems",
        "DBMS",
        "Data Structures",
        "Web Security",
        "Networking Protocols"
      ]
    }
  ],
  
  projects: [
    {
      id: "impossible-travel-detector",
      title: "Impossible Travel Detector",
      subtitle: "UEBA-INSPIRED THREAT DETECTION & SOC MONITORING",
      domainLabel: "// THREAT DETECTION",
      description: "Developed a UEBA-inspired detection engine that analyzes authentication logs and GeoIP data to identify impossible travel scenarios using the Haversine formula. Integrated VPN, TOR, and hosting provider intelligence to calculate risk scores (0–100) through a weighted risk engine. Built an interactive SOC dashboard featuring severity visualizations, a world travel map, alert approval, audit trails, and real-time analyst triage.",
      techStack: ["Python", "GeoIP", "Haversine Formula", "Threat Intelligence", "UEBA", "SOC Dashboard"],
      githubLink: "https://github.com/adityapitale/Impossible-Travel-Detector.git",
      demoLink: null,
      videoLink: "https://lnkd.in/p/drnPkEHT",
      highlight: true
    },
    {
      id: "brute-force-detection",
      title: "Brute Force Attack Detection",
      subtitle: "SIEM-BASED SECURITY MONITORING & ALERTING",
      domainLabel: "// SIEM",
      description: "Developed a brute-force detection workflow using Splunk to analyze authentication logs and identify suspicious login patterns. Created custom SPL queries to detect five or more consecutive failed login attempts followed by a successful login within 10 minutes. Configured Splunk alerts to monitor attack patterns and validate detection results through the Alerts dashboard.",
      techStack: ["Splunk", "SPL", "Linux Auth Logs", "SIEM", "Threat Detection"],
      githubLink: null,
      demoLink: null,
      videoLink: "https://lnkd.in/p/dNYCgK4Q",
      highlight: true
    },
    {
      id: "otp-bypass-burp",
      title: "OTP Bypass Demo & Remediation",
      subtitle: "WEB APPLICATION PENETRATION TESTING",
      domainLabel: "// APPSEC",
      description: "Developed a Python Flask-based login application to simulate OTP authentication and demonstrate common web security vulnerabilities. Identified an insecure backend validation flaw where the OTP was exposed in the JSON response. Used Burp Suite's Intercept and Repeater tools to analyze HTTP requests, extract the OTP, and demonstrate authentication bypass. Implemented server-side validation improvements to address the identified vulnerability.",
      techStack: ["Python Flask", "Burp Suite", "Web Security", "Penetration Testing", "HTTP Authentication"],
      githubLink: null,
      demoLink: null,
      videoLink: "https://lnkd.in/p/de9u2zvw",
      highlight: false
    },
    {
      id: "keylogger-threat-detect",
      title: "Keylogger & Threat Detection Tool",
      subtitle: "MALWARE BEHAVIOR ANALYSIS & ENDPOINT MONITORING",
      domainLabel: "// MALWARE ANALYSIS",
      description: "Developed a Python-based keylogger using Pynput to understand keystroke-capturing behavior and basic malware techniques. Implemented a complementary detection tool using Psutil, OS, and Glob to identify suspicious running processes and monitor modified text and log files. Explored basic endpoint monitoring techniques to understand potentially malicious activities and improve threat detection awareness.",
      techStack: ["Python", "Pynput", "Psutil", "OS", "Glob", "Process Monitoring", "Endpoint Security"],
      githubLink: null,
      demoLink: null,
      videoLink: "https://lnkd.in/p/djVau3nM",
      highlight: false
    },
    {
      id: "issue-reporter-gemini",
      title: "Issue Reporter – AI-Assisted Civic Issue Platform",
      subtitle: "AI-POWERED ISSUE CLASSIFICATION & REAL-TIME TRACKING",
      domainLabel: "// AI & FULL STACK",
      description: "Developed a full-stack civic issue reporting platform that enables users to report and track public infrastructure problems. Integrated Google's Gemini AI to analyze issue descriptions and automatically categorize reported problems. Implemented Firebase Authentication for secure user access and Cloud Firestore snapshot listeners for real-time status updates and issue tracking.",
      techStack: ["Firebase", "Gemini AI", "Cloud Firestore", "JavaScript", "Authentication", "AI Integration", "Real-Time Updates"],
      githubLink: "https://github.com/adityapitale/Issue-Reporter.git",
      demoLink: null,
      videoLink: "https://lnkd.in/p/drysPDA9",
      highlight: false
    },
    {
      id: "placement-management-system",
      title: "Placement Management System",
      subtitle: "BACKEND DEVELOPMENT & REST API DESIGN",
      domainLabel: "// BACKEND DEV",
      description: "Developed a placement management system using FastAPI and PostgreSQL to streamline institutional placement activities. Implemented JWT-based authentication and Role-Based Access Control (RBAC) for Admin, Trainer, and Student roles. Built REST API modules for student and college management, attendance tracking, assessments, placement drives, application tracking, and interview feedback. Also integrated placement analytics to support centralized monitoring and management of placement activities.",
      techStack: ["Python", "FastAPI", "PostgreSQL", "JWT", "Pydantic", "Passlib", "REST APIs", "RBAC"],
      githubLink: null,
      demoLink: null,
      videoLink: "https://lnkd.in/p/dyAgd-_W",
      highlight: false
    }
  ],
  
  certifications: [
    {
      id: "ibm-cybersecurity-analyst",
      title: "IBM Cybersecurity Analyst",
      issuer: "IBM",
      date: "2024",
      image: "assets/images/ibm_analyst.jpg",
      verificationLink: "https://www.ibm.com/training",
      credentialId: "IBM-CYBER-ANALYST"
    },
    {
      id: "ibm-cybersecurity-professional-v2",
      title: "IBM Cybersecurity Analyst Professional Certificate (V2)",
      issuer: "IBM",
      date: "2024",
      image: "assets/images/IBM_professional_certificate.jpg",
      verificationLink: "https://www.ibm.com/training",
      credentialId: "IBM-CYBER-PROF-V2"
    },
    {
      id: "microsoft-linkedin-cyber",
      title: "Career Essentials in Cybersecurity by Microsoft and LinkedIn",
      issuer: "LinkedIn Learning & Microsoft",
      date: "2024",
      image: "assets/images/carrer essen.png",
      verificationLink: "https://www.linkedin.com/learning/paths/career-essentials-in-cybersecurity-by-microsoft-and-linkedin",
      credentialId: "MSFT-LI-92841"
    },
    {
      id: "aws-cloud-security-foundation",
      title: "Cloud Security Foundation",
      issuer: "AWS Academy",
      date: "2024",
      image: "assets/images/cloud_security.png",
      verificationLink: "https://aws.amazon.com/training/awsacademy/",
      credentialId: "AWS-CLOUD-SEC-FND"
    },
    {
      id: "palo-alto-sec-ops-fundamentals",
      title: "Security Operations Fundamentals",
      issuer: "Palo Alto Networks",
      date: "2024",
      image: "assets/images/security_foundation.png",
      verificationLink: "https://www.paloaltonetworks.com/",
      credentialId: "PANW-SECOPS-FND"
    },
    {
      id: "palo-alto-net-sec-fundamentals",
      title: "Network Security Fundamentals",
      issuer: "Palo Alto Networks",
      date: "2024",
      image: "assets/images/network_security.png",
      verificationLink: "https://www.paloaltonetworks.com/",
      credentialId: "PANW-NETSEC-FND"
    },
    {
      id: "palo-alto-cloud-sec-fundamentals",
      title: "Cloud Security Fundamentals",
      issuer: "Palo Alto Networks",
      date: "2024",
      image: "assets/images/cloud_sec.png",
      verificationLink: "https://www.paloaltonetworks.com/",
      credentialId: "PANW-CLOUDSEC-FND"
    },
    {
      id: "aws-cloud-foundation",
      title: "Cloud Foundation",
      issuer: "AWS Academy",
      date: "2024",
      image: "assets/images/cloud_foundation.png",
      verificationLink: "https://aws.amazon.com/training/awsacademy/",
      credentialId: "AWS-CLOUD-FND"
    },
    {
      id: "ec-council-ehe",
      title: "Ethical Hacking Essentials (EHE)",
      issuer: "EC-Council",
      date: "2024",
      image: "assets/images/EC-Council.png",
      verificationLink: "https://www.eccouncil.org/",
      credentialId: "ECC-EHE-849202"
    },
    {
      id: "mastercard-cybersecurity-simulation",
      title: "Cybersecurity Job Simulation",
      issuer: "Mastercard & New York Jobs CEO Council",
      date: "2024",
      image: "assets/images/mastercard.png",
      verificationLink: "https://www.theforage.com/",
      credentialId: "MC-NYCEO-SIM"
    },
    {
      id: "deloitte-cybersecurity-simulation",
      title: "Cybersecurity Job Simulation",
      issuer: "Deloitte",
      date: "2024",
      image: "assets/images/Deloitte.png",
      verificationLink: "https://www.theforage.com/",
      credentialId: "DELOITTE-CYBER-SIM"
    },
    {
      id: "nptel-cybersecurity",
      title: "Cyber Security and Privacy ",
      issuer: "NPTEL-IIT Madras",
      date: "2025",
      image: "assets/images/nptel_cyber.png",
      verificationLink: "https://www.netacad.com/",
      credentialId: "NPTEL-CYBER-PRIVACY"
    },
    {
      id: "reliance-python-programming",
      title: "Python Programming Certificate",
      issuer: "Reliance Foundation | Skilling Academy",
      date: "2024",
      image: "assets/images/python_cert.png",
      verificationLink: "https://www.reliancefoundation.org/",
      credentialId: "RF-SKILL-PYTHON"
    },
    {
      id: "iit-bombay-python-training",
      title: "Certificate of Completion of Python 3.4.3 Training",
      issuer: "IIT Bombay",
      date: "2023",
      image: "assets/images/python_training.png",
      verificationLink: "https://spoken-tutorial.org/",
      credentialId: "IITB-PYTHON-343"
    },
    {
      id: "meta-db-structures-mysql",
      title: "Database Structures and Management with MySQL",
      issuer: "Meta",
      date: "2024",
      image: "assets/images/dbms.png",
      verificationLink: "https://www.coursera.org/learn/database-structures-and-management-with-mysql",
      credentialId: "META-DB-MYSQL"
    },
    {
      id: "cisco-os-basics",
      title: "Operating Systems Basics",
      issuer: "Cisco Networking Academy",
      date: "2023",
      image: "assets/images/os.png",
      verificationLink: "https://www.netacad.com/",
      credentialId: "CSCO-OS-BASICS"
    },
    {
      id: "meta-programming-in-python",
      title: "Programming in Python",
      issuer: "Meta",
      date: "2024",
      image: "assets/images/python2.png",
      verificationLink: "https://www.coursera.org/learn/programming-in-python",
      credentialId: "META-PYTHON-PROG"
    }
  ],
  
  experience: [
    
    {
      role: "Cybersecurity Trainee & Intern",
      organization: "CyberWarLab",
      period: "March 2026 - April 2026",
      type: "Internship",
      bullets: [
        "Gained exposure to VAPT methodologies and the penetration testing lifecycle.",
        "Explored reconnaissance, network scanning, and vulnerability identification.",
        "Studied security assessment, risk analysis, reporting, and remediation techniques."
      ]
    },
    {
      role: "Cybersecurity Virtual Intern",
      organization: "Palo Alto Networks",
      period: "April 2025 - June 2025",
      type: "Internship",
      bullets: [
        "Explored cybersecurity fundamentals, common cyber threats, and attack techniques.",
        "Learned network security, security controls, and defensive mechanisms.",
        "Gained exposure to threat identification, security monitoring, and incident response."
      ]
    },
    {
      role: "Social Media Lead",
      organization: "Swift Coding Club - MIT ADT University",
      period: "2023 - 2025",
      type: "Community",
      bullets: [
        "Managed the club's social media presence and online engagement.",
        "Planned and created content to promote club activities, events, and initiatives.",
        "Collaborated with team members to maintain consistent branding and communication."
      ]
    }
  ],
  
  events: [
    {
      title: "NVIDIA GeForce Day Pune 2026",
      host: "2026",
      date: "NVIDIA - Pune",
      description: "Attended NVIDIA GeForce Day in Pune, exploring advancements in GPU technology, real-time ray tracing, neural rendering, and AI acceleration. Experienced live demonstrations of next-generation gaming, AI workstations, and creative technologies.",
      image: "assets/images/nvidia_geforce_day.jpg"
    },
    {
      title: "Tier IV Data Center Infrastructure Visit",
      host: "2026",
      date: "Ctrl S - Navi Mumbai",
      description: "Visited Ctrl S's Tier IV data center in Navi Mumbai, gaining practical exposure to enterprise-grade infrastructure, server architecture, cooling systems, and redundant power distribution. Explored physical security, access controls, and data center operations.",
      image: "assets/images/datacenter_visit.png"
    },
    {
      title: "Identity Shield Cybersecurity Summit 2026",
      host: "2026",
      date: "MiniOrange - Pune",
      description: "Attended miniOrange's IdentityShield Summit in Pune, exploring enterprise cybersecurity and identity protection technologies. Gained insights into IAM, MFA, SSO, and Zero Trust security frameworks.",
      image: "assets/images/summit_miniorange.png"
    }
  ]
};
