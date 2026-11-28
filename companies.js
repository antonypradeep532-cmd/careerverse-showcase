// Verified dataset extracted directly from Online Job Portal.pdf (268 rows -> 127 unique employers)
// Missing fields (experience, contact, unspecified roles/qualifications) are preserved as "Not specified".
const COMPANIES = [
  {
    "id": 1,
    "boothCode": "CV-001",
    "name": "MRF TCR PLANT",
    "initials": "MT",
    "industry": "Manufacturing",
    "totalVacancies": 100,
    "locations": [
      "Perambalur"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 1,
        "jobType": "SSLC - Any",
        "location": "Perambalur",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 2,
        "jobType": "HSC - Any",
        "location": "Perambalur",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 3,
        "jobType": "Diploma - Any",
        "location": "Perambalur",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 4,
        "jobType": "Under Graduate - Any",
        "location": "Perambalur",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 2,
    "boothCode": "CV-002",
    "name": "BRIGHT INDIA",
    "initials": "BR",
    "industry": "Manufacturing",
    "totalVacancies": 205,
    "locations": [
      "Tiruppur"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Quality assurance Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Quality assurance Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 5,
        "jobType": "Quality assurance Manager",
        "location": "Tiruppur",
        "vacancies": 205,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 3,
    "boothCode": "CV-003",
    "name": "EELAM ASSOCIATES",
    "initials": "EA",
    "industry": "Other Sectors",
    "totalVacancies": 400,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Machine Operator"
    ],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any",
      "Machine Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 6,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 7,
        "jobType": "Machine Operator",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 4,
    "boothCode": "CV-004",
    "name": "Kay Arr Engineering Services",
    "initials": "KA",
    "industry": "Engineering",
    "totalVacancies": 20,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "jobTypes": [
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 8,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 5,
    "boothCode": "CV-005",
    "name": "AK enterprises",
    "initials": "AK",
    "industry": "Manufacturing",
    "totalVacancies": 230,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Multi Skill Technician (Food Processing)"
    ],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "Multi Skill Technician (Food Processing)"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 9,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 10,
        "jobType": "Multi Skill Technician (Food Processing)",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 6,
    "boothCode": "CV-006",
    "name": "MANI ENTERPRISES",
    "initials": "MA",
    "industry": "Other Sectors",
    "totalVacancies": 250,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 11,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 7,
    "boothCode": "CV-007",
    "name": "LOGSKIM SOLUTIONS PRIVATE LIMITED",
    "initials": "LO",
    "industry": "Other Sectors",
    "totalVacancies": 125,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 12,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 75,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 13,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 8,
    "boothCode": "CV-008",
    "name": "ALL PRIVATE BANKING SECTOR OLI CAREER MAX",
    "initials": "AB",
    "industry": "Banking & Finance",
    "totalVacancies": 30,
    "locations": [
      "Salem"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "CASA Sales Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "CASA Sales Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 14,
        "jobType": "CASA Sales Manager",
        "location": "Salem",
        "vacancies": 30,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 9,
    "boothCode": "CV-009",
    "name": "Hivision business corporation",
    "initials": "HB",
    "industry": "Other Sectors",
    "totalVacancies": 32,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "ADMIN HR"
    ],
    "qualifications": [],
    "jobTypes": [
      "ADMIN HR"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 15,
        "jobType": "ADMIN HR",
        "location": "Madurai",
        "vacancies": 32,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 10,
    "boothCode": "CV-010",
    "name": "Book My Nurse",
    "initials": "BM",
    "industry": "Healthcare",
    "totalVacancies": 300,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "General Duty Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "General Duty Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 16,
        "jobType": "General Duty Assistant",
        "location": "Madurai",
        "vacancies": 300,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 11,
    "boothCode": "CV-011",
    "name": "Nursing Station Health Care Private limited",
    "initials": "NS",
    "industry": "Healthcare",
    "totalVacancies": 300,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "General Duty Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "General Duty Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 17,
        "jobType": "General Duty Assistant",
        "location": "Madurai",
        "vacancies": 300,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 12,
    "boothCode": "CV-012",
    "name": "Madurai Home Nursing",
    "initials": "MH",
    "industry": "Healthcare",
    "totalVacancies": 300,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "General Duty Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "General Duty Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 18,
        "jobType": "General Duty Assistant",
        "location": "Madurai",
        "vacancies": 300,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 13,
    "boothCode": "CV-013",
    "name": "AROCKIA HOME NURSING",
    "initials": "AH",
    "industry": "Healthcare",
    "totalVacancies": 300,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "General Duty Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "General Duty Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 19,
        "jobType": "General Duty Assistant",
        "location": "Madurai",
        "vacancies": 300,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 14,
    "boothCode": "CV-014",
    "name": "VELAVAN SERVICES",
    "initials": "VE",
    "industry": "Other Sectors",
    "totalVacancies": 650,
    "locations": [
      "Kancheepuram",
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 20,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 150,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 21,
        "jobType": "HSC - Any",
        "location": "Chennai",
        "vacancies": 150,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 22,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 23,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 150,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 15,
    "boothCode": "CV-015",
    "name": "Samarthanam Trust for the Disabled",
    "initials": "ST",
    "industry": "Education",
    "totalVacancies": 15,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 24,
        "jobType": "SSLC - Any",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 16,
    "boothCode": "CV-016",
    "name": "PK FACILITY SERVICE PVT LTD Hiring For :",
    "initials": "PF",
    "industry": "Other Sectors",
    "totalVacancies": 150,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Machine Operator",
      "PACKING HELPER"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator",
      "PACKING HELPER"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 25,
        "jobType": "Machine Operator",
        "location": "Coimbatore",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 132,
        "jobType": "PACKING HELPER",
        "location": "Coimbatore",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 17,
    "boothCode": "CV-017",
    "name": "Quest Certification Pvt Ltd",
    "initials": "QC",
    "industry": "Other Sectors",
    "totalVacancies": 20,
    "locations": [
      "Madurai",
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Bachelors Others",
      "Under Graduate - Bachelor of Commerce - COMMERCE"
    ],
    "jobTypes": [
      "Under Graduate - Bachelors Others",
      "Under Graduate - Bachelor of Commerce - COMMERCE"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 26,
        "jobType": "Under Graduate - Bachelors Others",
        "location": "Madurai",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 27,
        "jobType": "Under Graduate - Bachelor of Commerce - COMMERCE",
        "location": "Chennai",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 18,
    "boothCode": "CV-018",
    "name": "CuManS Pvt Ltd",
    "initials": "CU",
    "industry": "Manufacturing",
    "totalVacancies": 500,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Assembly Line Operator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Assembly Line Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 28,
        "jobType": "Assembly Line Operator",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 19,
    "boothCode": "CV-019",
    "name": "Sabari Distribution pvt ltd",
    "initials": "SD",
    "industry": "Retail",
    "totalVacancies": 12,
    "locations": [
      "Madurai",
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Retail Sales Associate",
      "Delivery Person"
    ],
    "qualifications": [],
    "jobTypes": [
      "Retail Sales Associate",
      "Delivery Person"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 29,
        "jobType": "Retail Sales Associate",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 30,
        "jobType": "Delivery Person",
        "location": "Coimbatore",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 20,
    "boothCode": "CV-020",
    "name": "MGM Pushpam Chits Private Limited",
    "initials": "MP",
    "industry": "Banking & Finance",
    "totalVacancies": 30,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "7500-10000"
    ],
    "roles": [
      "Marketing Executive",
      "Telecaller"
    ],
    "qualifications": [],
    "jobTypes": [
      "Marketing Executive",
      "Telecaller"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 31,
        "jobType": "Marketing Executive",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 32,
        "jobType": "Telecaller",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "7500-10000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 21,
    "boothCode": "CV-021",
    "name": "Wind World India Ltd",
    "initials": "WW",
    "industry": "Engineering",
    "totalVacancies": 400,
    "locations": [
      "Dindigul",
      "Tirunelveli"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "jobTypes": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 33,
        "jobType": "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
        "location": "Dindigul",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 34,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Dindigul",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 35,
        "jobType": "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
        "location": "Tirunelveli",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 22,
    "boothCode": "CV-022",
    "name": "Exotic Business Corporation",
    "initials": "EB",
    "industry": "Other Sectors",
    "totalVacancies": 65,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "ADMIN HR"
    ],
    "qualifications": [],
    "jobTypes": [
      "ADMIN HR"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 36,
        "jobType": "ADMIN HR",
        "location": "Madurai",
        "vacancies": 65,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 23,
    "boothCode": "CV-023",
    "name": "NMS PVT LTD",
    "initials": "NM",
    "industry": "Manufacturing",
    "totalVacancies": 2000,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - AUTOMOBILE ENGINEERING",
      "HSC - Any",
      "SSLC - Any"
    ],
    "jobTypes": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - AUTOMOBILE ENGINEERING",
      "HSC - Any",
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 37,
        "jobType": "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 38,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - AUTOMOBILE ENGINEERING",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 39,
        "jobType": "HSC - Any",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 40,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 24,
    "boothCode": "CV-024",
    "name": "mass hr solutions",
    "initials": "MH",
    "industry": "Other Sectors",
    "totalVacancies": 180,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Below SSLC - Any",
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Diploma - Diploma In Engineering - ELECTRONICS AND COMMUNICATION ENGINEERING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRICAL AND ELECTRONIC ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - MECHANICAL ENGINGEERING"
    ],
    "jobTypes": [
      "Below SSLC - Any",
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "Diploma - Diploma In Engineering - ELECTRONICS AND COMMUNICATION ENGINEERING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRICAL AND ELECTRONIC ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING",
      "Under Graduate - Bachelor of Engineering / Technology - MECHANICAL ENGINGEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 41,
        "jobType": "Below SSLC - Any",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 42,
        "jobType": "SSLC - Any",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 43,
        "jobType": "HSC - Any",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 44,
        "jobType": "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 46,
        "jobType": "Diploma - Diploma In Engineering - ELECTRONICS AND COMMUNICATION ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 47,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 48,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - ELECTRICAL AND ELECTRONIC ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 49,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 50,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - MECHANICAL ENGINGEERING",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 25,
    "boothCode": "CV-025",
    "name": "PINNOVA SOLUTIONS PVT LTD",
    "initials": "PI",
    "industry": "Other Sectors",
    "totalVacancies": 57,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000",
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 45,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 45,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      },
      {
        "sno": 51,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 12,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 26,
    "boothCode": "CV-026",
    "name": "Oswal Computers and Consultants Pvt Ltd",
    "initials": "OC",
    "industry": "IT & Technology",
    "totalVacancies": 200,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Business Correspondent & Business Facilitator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Correspondent & Business Facilitator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 52,
        "jobType": "Business Correspondent & Business Facilitator",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 53,
        "jobType": "Business Correspondent & Business Facilitator",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 27,
    "boothCode": "CV-027",
    "name": "RRK VALVES",
    "initials": "RV",
    "industry": "Manufacturing",
    "totalVacancies": 25,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Below SSLC - Any"
    ],
    "jobTypes": [
      "Below SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 54,
        "jobType": "Below SSLC - Any",
        "location": "Coimbatore",
        "vacancies": 25,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 28,
    "boothCode": "CV-028",
    "name": "M M FORGINGS LTD - PLANT 4",
    "initials": "MM",
    "industry": "Manufacturing",
    "totalVacancies": 30,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any"
    ],
    "jobTypes": [
      "Diploma - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 55,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 29,
    "boothCode": "CV-029",
    "name": "DRIVE MANAGEMENT SERVICES Hiring For :",
    "initials": "DM",
    "industry": "Other Sectors",
    "totalVacancies": 500,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 56,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 30,
    "boothCode": "CV-030",
    "name": "Ion Techniques",
    "initials": "IT",
    "industry": "IT & Technology",
    "totalVacancies": 100,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 57,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 58,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 31,
    "boothCode": "CV-031",
    "name": "MONTE ASSOCIATE MATC",
    "initials": "MA",
    "industry": "Other Sectors",
    "totalVacancies": 20,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any"
    ],
    "jobTypes": [
      "HSC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 59,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 32,
    "boothCode": "CV-032",
    "name": "SREE KUMARAN THANGAMALIGAI",
    "initials": "SK",
    "industry": "Retail",
    "totalVacancies": 25,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Sales Associate"
    ],
    "qualifications": [],
    "jobTypes": [
      "Sales Associate"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 60,
        "jobType": "Sales Associate",
        "location": "Coimbatore",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 33,
    "boothCode": "CV-033",
    "name": "Rico Auto Industries Limited",
    "initials": "RA",
    "industry": "Manufacturing",
    "totalVacancies": 800,
    "locations": [
      "Kancheepuram"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Diploma Others - OTHERS",
      "National Trade Certificate (NTC) - Any",
      "Under Graduate - Bachelor of Arts"
    ],
    "jobTypes": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Diploma Others - OTHERS",
      "National Trade Certificate (NTC) - Any",
      "Under Graduate - Bachelor of Arts"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 61,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 62,
        "jobType": "HSC - Any",
        "location": "Kancheepuram",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 63,
        "jobType": "Diploma - Diploma Others - OTHERS",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 64,
        "jobType": "National Trade Certificate (NTC) - Any",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 65,
        "jobType": "Under Graduate - Bachelor of Arts",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 34,
    "boothCode": "CV-034",
    "name": "TEXMO INDUSTRIES",
    "initials": "TI",
    "industry": "Manufacturing",
    "totalVacancies": 145,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "Diploma - Diploma In Engineering",
      "Under Graduate - Bachelor of Engineering / Technology",
      "National Apprentice Certificate (NAC) - Any",
      "National Trade Certificate (NTC) - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "Diploma - Diploma In Engineering",
      "Under Graduate - Bachelor of Engineering / Technology",
      "National Apprentice Certificate (NAC) - Any",
      "National Trade Certificate (NTC) - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 66,
        "jobType": "SSLC - Any",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 67,
        "jobType": "Diploma - Diploma In Engineering",
        "location": "Coimbatore",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 68,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology",
        "location": "Coimbatore",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 69,
        "jobType": "National Apprentice Certificate (NAC) - Any",
        "location": "Coimbatore",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 70,
        "jobType": "National Trade Certificate (NTC) - Any",
        "location": "Coimbatore",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 35,
    "boothCode": "CV-035",
    "name": "Exel india Trade links",
    "initials": "ET",
    "industry": "Other Sectors",
    "totalVacancies": 15,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 71,
        "jobType": "Business Development Executive",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 36,
    "boothCode": "CV-036",
    "name": "Distil Education technology Pvt Ltd",
    "initials": "DE",
    "industry": "Education",
    "totalVacancies": 100,
    "locations": [
      "Kancheepuram"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 72,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 100,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 37,
    "boothCode": "CV-037",
    "name": "SULOCHANA COTTON SPINNING MILLS PVT LTD",
    "initials": "SC",
    "industry": "Manufacturing",
    "totalVacancies": 70,
    "locations": [
      "Tiruppur"
    ],
    "salaries": [
      "15,000 - 25,000",
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "SSLC - Any",
      "National Trade Certificate (NTC) - Fitter",
      "Under Graduate - Bachelor of Commerce - ACCOUNTANCY&AUDITING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "jobTypes": [
      "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
      "SSLC - Any",
      "National Trade Certificate (NTC) - Fitter",
      "Under Graduate - Bachelor of Commerce - ACCOUNTANCY&AUDITING",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 73,
        "jobType": "Diploma - Diploma In Engineering - ELECTRICAL AND ELECTRONICS ENGINEERING",
        "location": "Tiruppur",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 74,
        "jobType": "SSLC - Any",
        "location": "Tiruppur",
        "vacancies": 25,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 75,
        "jobType": "National Trade Certificate (NTC) - Fitter",
        "location": "Tiruppur",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 76,
        "jobType": "Under Graduate - Bachelor of Commerce - ACCOUNTANCY&AUDITING",
        "location": "Tiruppur",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 77,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Tiruppur",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 38,
    "boothCode": "CV-038",
    "name": "PASUMAI BHARATHAM AGRI SOLUTIONS",
    "initials": "PB",
    "industry": "Other Sectors",
    "totalVacancies": 50,
    "locations": [
      "Thiruchirappalli"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Agriculture Extension Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Agriculture Extension Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 78,
        "jobType": "Agriculture Extension Executive",
        "location": "Thiruchirappalli",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 39,
    "boothCode": "CV-039",
    "name": "ACMEHVAC",
    "initials": "AC",
    "industry": "Engineering",
    "totalVacancies": 30,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Field Technician - Air Conditioner"
    ],
    "qualifications": [],
    "jobTypes": [
      "Field Technician - Air Conditioner"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 79,
        "jobType": "Field Technician - Air Conditioner",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 40,
    "boothCode": "CV-040",
    "name": "Accurate Steel Forgings India Limited",
    "initials": "AS",
    "industry": "Manufacturing",
    "totalVacancies": 150,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [
      "Lab Assistant",
      "Machine Operator"
    ],
    "qualifications": [
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "Below SSLC - Any",
      "Diploma - Diploma In Engineering - METALLURGY"
    ],
    "jobTypes": [
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "Below SSLC - Any",
      "Diploma - Diploma In Engineering - METALLURGY",
      "Lab Assistant",
      "Machine Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 80,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 81,
        "jobType": "Below SSLC - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 82,
        "jobType": "Diploma - Diploma In Engineering - METALLURGY",
        "location": "Chennai",
        "vacancies": 5,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      },
      {
        "sno": 83,
        "jobType": "Lab Assistant",
        "location": "Chennai",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 84,
        "jobType": "Machine Operator",
        "location": "Chennai",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 41,
    "boothCode": "CV-041",
    "name": "AUTOMOBILES",
    "initials": "AU",
    "industry": "Manufacturing",
    "totalVacancies": 250,
    "locations": [
      "Pudukkottai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any",
      "Under Graduate - Any",
      "HSC - Any"
    ],
    "jobTypes": [
      "Diploma - Any",
      "Under Graduate - Any",
      "HSC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 85,
        "jobType": "Diploma - Any",
        "location": "Pudukkottai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 86,
        "jobType": "Under Graduate - Any",
        "location": "Pudukkottai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 87,
        "jobType": "HSC - Any",
        "location": "Pudukkottai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 42,
    "boothCode": "CV-042",
    "name": "TOOLCOM INNOVATIVE SOLUTIONS PRIVATE LIMITED",
    "initials": "TI",
    "industry": "Manufacturing",
    "totalVacancies": 10,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Machine Operator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 88,
        "jobType": "Machine Operator",
        "location": "Coimbatore",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 43,
    "boothCode": "CV-043",
    "name": "VISHAL PRECISION PRODUCTS PRIVATE LIMITED",
    "initials": "VP",
    "industry": "Manufacturing",
    "totalVacancies": 42,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Machine Operator",
      "Fitter"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator",
      "Fitter"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 89,
        "jobType": "Machine Operator",
        "location": "Coimbatore",
        "vacancies": 22,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 90,
        "jobType": "Fitter",
        "location": "Coimbatore",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 44,
    "boothCode": "CV-044",
    "name": "RESOURCE SOLUTIONS KORP",
    "initials": "RK",
    "industry": "Other Sectors",
    "totalVacancies": 100,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any",
      "Diploma - Any",
      "SSLC - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any",
      "Diploma - Any",
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 91,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 92,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 35,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 93,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 45,
    "boothCode": "CV-045",
    "name": "HINDUSTAN BUISNESS ORGANISATION PVT LTD",
    "initials": "HB",
    "industry": "Manufacturing",
    "totalVacancies": 38,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Production Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "Production Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 94,
        "jobType": "Production Assistant",
        "location": "Coimbatore",
        "vacancies": 38,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 46,
    "boothCode": "CV-046",
    "name": "IMPETUS BTC",
    "initials": "IB",
    "industry": "Other Sectors",
    "totalVacancies": 55,
    "locations": [
      "Pudukkottai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Assignment Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Assignment Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 95,
        "jobType": "Assignment Manager",
        "location": "Pudukkottai",
        "vacancies": 55,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 47,
    "boothCode": "CV-047",
    "name": "Muthoot Homefin India Ltd",
    "initials": "MH",
    "industry": "Banking & Finance",
    "totalVacancies": 6,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 96,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 6,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 48,
    "boothCode": "CV-048",
    "name": "AGTRS I DART PRIVATE LIMITED",
    "initials": "AI",
    "industry": "Other Sectors",
    "totalVacancies": 50,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 97,
        "jobType": "Under Graduate - Any",
        "location": "Coimbatore",
        "vacancies": 50,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 49,
    "boothCode": "CV-049",
    "name": "GEE KAY HUMAN RESOURCES PVT LTD",
    "initials": "GK",
    "industry": "Other Sectors",
    "totalVacancies": 500,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 98,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 500,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 50,
    "boothCode": "CV-050",
    "name": "SM MARAINS ADVANCES GEAR BOXS INDIA PRIVATE LTD",
    "initials": "SM",
    "industry": "Manufacturing",
    "totalVacancies": 65,
    "locations": [
      "Kanniyakumari",
      "Kancheepuram"
    ],
    "salaries": [
      "15,000 - 25,000",
      "~15,000"
    ],
    "roles": [
      "Technician",
      "Trainee",
      "Spare Parts Operations In-charge",
      "Petrol Pump Operator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Technician",
      "Trainee",
      "Spare Parts Operations In-charge",
      "Petrol Pump Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 99,
        "jobType": "Technician",
        "location": "Kanniyakumari",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 100,
        "jobType": "Trainee",
        "location": "Kanniyakumari",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 101,
        "jobType": "Spare Parts Operations In-charge",
        "location": "Kanniyakumari",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 102,
        "jobType": "Petrol Pump Operator",
        "location": "Kancheepuram",
        "vacancies": 15,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 51,
    "boothCode": "CV-051",
    "name": "ARASFIRMA",
    "initials": "AR",
    "industry": "Manufacturing",
    "totalVacancies": 100,
    "locations": [
      "Tiruppur"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Machine Operator",
      "Quality assurance Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator",
      "Quality assurance Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 103,
        "jobType": "Machine Operator",
        "location": "Tiruppur",
        "vacancies": 50,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 106,
        "jobType": "Quality assurance Manager",
        "location": "Tiruppur",
        "vacancies": 50,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 52,
    "boothCode": "CV-052",
    "name": "SUKRAA ENTERPRISES",
    "initials": "SU",
    "industry": "Other Sectors",
    "totalVacancies": 200,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "National Trade Certificate (NTC) - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "National Trade Certificate (NTC) - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 104,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 105,
        "jobType": "National Trade Certificate (NTC) - Any",
        "location": "Chennai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 53,
    "boothCode": "CV-053",
    "name": "TVS SRICHAKRA LIMITED",
    "initials": "TS",
    "industry": "Manufacturing",
    "totalVacancies": 400,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Quality assurance Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Quality assurance Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 107,
        "jobType": "Quality assurance Manager",
        "location": "Madurai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 108,
        "jobType": "Quality assurance Manager",
        "location": "Madurai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 54,
    "boothCode": "CV-054",
    "name": "IFB INDUSTRIES LIMITED",
    "initials": "II",
    "industry": "Manufacturing",
    "totalVacancies": 30,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 109,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 55,
    "boothCode": "CV-055",
    "name": "Time max business corporation",
    "initials": "TM",
    "industry": "Other Sectors",
    "totalVacancies": 28,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 110,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 28,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 56,
    "boothCode": "CV-056",
    "name": "SSSH Equipments Pvt Ltd",
    "initials": "SE",
    "industry": "Engineering",
    "totalVacancies": 120,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [
      "Mechanic (Hydraulic)",
      "Junior Mechanic (Electrical/ Electronics/Instrumentation)",
      "Junior Mechanic (Hydraulic)"
    ],
    "qualifications": [
      "Diploma - Any"
    ],
    "jobTypes": [
      "Mechanic (Hydraulic)",
      "Diploma - Any",
      "Junior Mechanic (Electrical/ Electronics/Instrumentation)",
      "Junior Mechanic (Hydraulic)"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 111,
        "jobType": "Mechanic (Hydraulic)",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 112,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 113,
        "jobType": "Junior Mechanic (Electrical/ Electronics/Instrumentation)",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      },
      {
        "sno": 114,
        "jobType": "Junior Mechanic (Hydraulic)",
        "location": "Chennai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 57,
    "boothCode": "CV-057",
    "name": "sree Palanimurugan Trust",
    "initials": "SP",
    "industry": "Education",
    "totalVacancies": 90,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [
      "Electrical Technician"
    ],
    "qualifications": [
      "Diploma - Any"
    ],
    "jobTypes": [
      "Electrical Technician",
      "Diploma - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 115,
        "jobType": "Electrical Technician",
        "location": "Coimbatore",
        "vacancies": 30,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 116,
        "jobType": "Diploma - Any",
        "location": "Coimbatore",
        "vacancies": 60,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 58,
    "boothCode": "CV-058",
    "name": "NACHIMUTHU INDUSTRIAL ASSOCIATION",
    "initials": "NI",
    "industry": "Education",
    "totalVacancies": 1080,
    "locations": [
      "Tiruppur",
      "Coimbatore",
      "Thenkasi"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "CNC Operator - Turning",
      "Four Wheeler Service Technician",
      "Draughtsman - Mechanical",
      "Solar PV Installer - Electrical",
      "Solar PV Installer (Suryamitra)",
      "Industrial Automation Technician",
      "Programmable Logic Controller (PLC) Programmer and Troubleshooter",
      "Assembly Line Operator"
    ],
    "qualifications": [
      "Under Graduate - Bachelor of Engineering / Technology"
    ],
    "jobTypes": [
      "CNC Operator - Turning",
      "Four Wheeler Service Technician",
      "Draughtsman - Mechanical",
      "Solar PV Installer - Electrical",
      "Solar PV Installer (Suryamitra)",
      "Industrial Automation Technician",
      "Programmable Logic Controller (PLC) Programmer and Troubleshooter",
      "Under Graduate - Bachelor of Engineering / Technology",
      "Assembly Line Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 117,
        "jobType": "CNC Operator - Turning",
        "location": "Tiruppur",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 118,
        "jobType": "Four Wheeler Service Technician",
        "location": "Coimbatore",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 119,
        "jobType": "Draughtsman - Mechanical",
        "location": "Coimbatore",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 120,
        "jobType": "Solar PV Installer - Electrical",
        "location": "Thenkasi",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 121,
        "jobType": "Solar PV Installer (Suryamitra)",
        "location": "Thenkasi",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 122,
        "jobType": "Industrial Automation Technician",
        "location": "Coimbatore",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 123,
        "jobType": "Programmable Logic Controller (PLC) Programmer and Troubleshooter",
        "location": "Coimbatore",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 124,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology",
        "location": "Tiruppur",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 125,
        "jobType": "Assembly Line Operator",
        "location": "Coimbatore",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 59,
    "boothCode": "CV-059",
    "name": "Omnex Quality Academy India Pvt Ltd",
    "initials": "OQ",
    "industry": "Education",
    "totalVacancies": 100,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Quality assurance Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Quality assurance Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 126,
        "jobType": "Quality assurance Manager",
        "location": "Chennai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 60,
    "boothCode": "CV-060",
    "name": "LALITHAA JEWELLERY MART PVT LTD",
    "initials": "LJ",
    "industry": "Retail",
    "totalVacancies": 100,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Jewellery Retail Sales Associate"
    ],
    "qualifications": [],
    "jobTypes": [
      "Jewellery Retail Sales Associate"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 127,
        "jobType": "Jewellery Retail Sales Associate",
        "location": "Chennai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 61,
    "boothCode": "CV-061",
    "name": "DHANAM PUC HEALTH CARE CENTRE",
    "initials": "DP",
    "industry": "Healthcare",
    "totalVacancies": 60,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 128,
        "jobType": "Business Development Executive",
        "location": "Madurai",
        "vacancies": 60,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 62,
    "boothCode": "CV-062",
    "name": "IL Groups of company",
    "initials": "IO",
    "industry": "Other Sectors",
    "totalVacancies": 25,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 129,
        "jobType": "Business Development Executive",
        "location": "Madurai",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 63,
    "boothCode": "CV-063",
    "name": "Eagle Solution",
    "initials": "ES",
    "industry": "Engineering",
    "totalVacancies": 200,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "Safety Officer"
    ],
    "qualifications": [],
    "jobTypes": [
      "Safety Officer"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 130,
        "jobType": "Safety Officer",
        "location": "Madurai",
        "vacancies": 200,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 64,
    "boothCode": "CV-064",
    "name": "PRATHAM EDUCATION FOUNDATION",
    "initials": "PE",
    "industry": "Education",
    "totalVacancies": 200,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 131,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 65,
    "boothCode": "CV-065",
    "name": "RUPEEAPEX GROUP OF COMAPNIES",
    "initials": "RO",
    "industry": "Banking & Finance",
    "totalVacancies": 100,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 133,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 66,
    "boothCode": "CV-066",
    "name": "UNICORN MARKETING TRAINING CENTER",
    "initials": "UM",
    "industry": "Education",
    "totalVacancies": 10,
    "locations": [
      "Salem"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Bachelor of Management - MARKETING/BANK MANAGEMENT"
    ],
    "jobTypes": [
      "Under Graduate - Bachelor of Management - MARKETING/BANK MANAGEMENT"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 134,
        "jobType": "Under Graduate - Bachelor of Management - MARKETING/BANK MANAGEMENT",
        "location": "Salem",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 67,
    "boothCode": "CV-067",
    "name": "BHARGAVE RUBBER PRIVATE LIMITED",
    "initials": "BR",
    "industry": "Manufacturing",
    "totalVacancies": 20,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Machine Operator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 135,
        "jobType": "Machine Operator",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 68,
    "boothCode": "CV-068",
    "name": "Adhiparasakthi Hospitals",
    "initials": "AH",
    "industry": "Healthcare",
    "totalVacancies": 110,
    "locations": [
      "Chengalpattu"
    ],
    "salaries": [
      "15,000 - 25,000",
      "~15,000"
    ],
    "roles": [
      "STAFF NURSE",
      "Blood Bank Technician",
      "Optical Technician"
    ],
    "qualifications": [
      "Below SSLC - Any",
      "Post Graduate - Master of Management - HOSPITALITY MANAGEMENT"
    ],
    "jobTypes": [
      "STAFF NURSE",
      "Blood Bank Technician",
      "Below SSLC - Any",
      "Post Graduate - Master of Management - HOSPITALITY MANAGEMENT",
      "Optical Technician"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 136,
        "jobType": "STAFF NURSE",
        "location": "Chengalpattu",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 137,
        "jobType": "Blood Bank Technician",
        "location": "Chengalpattu",
        "vacancies": 3,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 138,
        "jobType": "Below SSLC - Any",
        "location": "Chengalpattu",
        "vacancies": 30,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 139,
        "jobType": "Post Graduate - Master of Management - HOSPITALITY MANAGEMENT",
        "location": "Chengalpattu",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 140,
        "jobType": "Optical Technician",
        "location": "Chengalpattu",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 141,
        "jobType": "STAFF NURSE",
        "location": "Chengalpattu",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 145,
        "jobType": "Below SSLC - Any",
        "location": "Chengalpattu",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 69,
    "boothCode": "CV-069",
    "name": "SURYA EDUCATIONAL TRUST",
    "initials": "SE",
    "industry": "Education",
    "totalVacancies": 140,
    "locations": [
      "Villupuram"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 142,
        "jobType": "Under Graduate - Any",
        "location": "Villupuram",
        "vacancies": 140,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 70,
    "boothCode": "CV-070",
    "name": "KALVI Trust",
    "initials": "KT",
    "industry": "Education",
    "totalVacancies": 200,
    "locations": [
      "Theni"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Junior Software Developer"
    ],
    "qualifications": [
      "HSC - Any"
    ],
    "jobTypes": [
      "HSC - Any",
      "Junior Software Developer"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 143,
        "jobType": "HSC - Any",
        "location": "Theni",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 144,
        "jobType": "Junior Software Developer",
        "location": "Theni",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 71,
    "boothCode": "CV-071",
    "name": "CH SOLUTIONS",
    "initials": "CH",
    "industry": "IT & Technology",
    "totalVacancies": 25,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Bachelor of Engineering / Technology - COMPUTER SCIENCE AND ENGINEERING"
    ],
    "jobTypes": [
      "Under Graduate - Bachelor of Engineering / Technology - COMPUTER SCIENCE AND ENGINEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 146,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - COMPUTER SCIENCE AND ENGINEERING",
        "location": "Chennai",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 72,
    "boothCode": "CV-072",
    "name": "Magic Bus",
    "initials": "MB",
    "industry": "Education",
    "totalVacancies": 150,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Analyst"
    ],
    "qualifications": [],
    "jobTypes": [
      "Analyst"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 147,
        "jobType": "Analyst",
        "location": "Madurai",
        "vacancies": 150,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 73,
    "boothCode": "CV-073",
    "name": "TVS MOTOR COMPANY LIMITED",
    "initials": "TM",
    "industry": "Manufacturing",
    "totalVacancies": 100,
    "locations": [
      "Krishnagiri"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Trainee"
    ],
    "qualifications": [],
    "jobTypes": [
      "Trainee"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 148,
        "jobType": "Trainee",
        "location": "Krishnagiri",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 74,
    "boothCode": "CV-074",
    "name": "TATA CAPITAL LIMITED",
    "initials": "TC",
    "industry": "Banking & Finance",
    "totalVacancies": 15,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Microfinance Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Microfinance Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 149,
        "jobType": "Microfinance Executive",
        "location": "Madurai",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 75,
    "boothCode": "CV-075",
    "name": "Bharti Airtel Ltd",
    "initials": "BA",
    "industry": "IT & Technology",
    "totalVacancies": 138,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [
      "Network Administrator"
    ],
    "qualifications": [],
    "jobTypes": [
      "Network Administrator"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 150,
        "jobType": "Network Administrator",
        "location": "Madurai",
        "vacancies": 138,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 76,
    "boothCode": "CV-076",
    "name": "SS JEWELLERS",
    "initials": "SJ",
    "industry": "Retail",
    "totalVacancies": 32,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [
      "Sales Associate",
      "Distributor Salesman",
      "Marketing Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Sales Associate",
      "Distributor Salesman",
      "Marketing Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 151,
        "jobType": "Sales Associate",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 152,
        "jobType": "Distributor Salesman",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 154,
        "jobType": "Marketing Manager",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 77,
    "boothCode": "CV-077",
    "name": "HI TECH ENTERPRISES",
    "initials": "HT",
    "industry": "Manufacturing",
    "totalVacancies": 38,
    "locations": [
      "Kancheepuram",
      "Chengalpattu"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Maintenance Technician",
      "Machine Operator",
      "Quality Controller",
      "Tool Room Operator",
      "Maintenance Assistant/ Helper"
    ],
    "qualifications": [],
    "jobTypes": [
      "Maintenance Technician",
      "Machine Operator",
      "Quality Controller",
      "Tool Room Operator",
      "Maintenance Assistant/ Helper"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 153,
        "jobType": "Maintenance Technician",
        "location": "Kancheepuram",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 182,
        "jobType": "Machine Operator",
        "location": "Chengalpattu",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 183,
        "jobType": "Quality Controller",
        "location": "Chengalpattu",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 184,
        "jobType": "Tool Room Operator",
        "location": "Chengalpattu",
        "vacancies": 3,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 185,
        "jobType": "Maintenance Assistant/ Helper",
        "location": "Chengalpattu",
        "vacancies": 3,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 78,
    "boothCode": "CV-078",
    "name": "TP Solar Limited",
    "initials": "TS",
    "industry": "Engineering",
    "totalVacancies": 50,
    "locations": [
      "Tirunelveli"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Trainee"
    ],
    "qualifications": [],
    "jobTypes": [
      "Trainee"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 155,
        "jobType": "Trainee",
        "location": "Tirunelveli",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 79,
    "boothCode": "CV-079",
    "name": "APOLLO HOSPITALS ENTERPRISE LTD PHARMACY DIVISION",
    "initials": "AH",
    "industry": "Healthcare",
    "totalVacancies": 50,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 156,
        "jobType": "SSLC - Any",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 157,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 158,
        "jobType": "Diploma - Any",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 159,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 80,
    "boothCode": "CV-080",
    "name": "Medhavi Aspire Pvt Ltd",
    "initials": "MA",
    "industry": "Other Sectors",
    "totalVacancies": 190,
    "locations": [
      "Kancheepuram",
      "Chengalpattu"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Packing Helper"
    ],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "Packing Helper"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 160,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 161,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 162,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 163,
        "jobType": "Packing Helper",
        "location": "Chengalpattu",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 81,
    "boothCode": "CV-081",
    "name": "SIS Prosegur Holdings Private Limited",
    "initials": "SP",
    "industry": "Other Sectors",
    "totalVacancies": 27,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any",
      "SSLC - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "HSC - Any",
      "SSLC - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 164,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 15,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 165,
        "jobType": "SSLC - Any",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 166,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 82,
    "boothCode": "CV-082",
    "name": "Adecco india pvt ltd Hiring For :",
    "initials": "AD",
    "industry": "Other Sectors",
    "totalVacancies": 1000,
    "locations": [
      "Krishnagiri"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "- Any"
    ],
    "jobTypes": [
      "- Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 167,
        "jobType": "- Any",
        "location": "Krishnagiri",
        "vacancies": 1000,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 83,
    "boothCode": "CV-083",
    "name": "Royal Enfield Academy for Technical Skills",
    "initials": "RE",
    "industry": "Education",
    "totalVacancies": 200,
    "locations": [
      "Chennai",
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 168,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 169,
        "jobType": "Under Graduate - Any",
        "location": "Coimbatore",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 84,
    "boothCode": "CV-084",
    "name": "Balu Auto Components pvt tld",
    "initials": "BA",
    "industry": "Manufacturing",
    "totalVacancies": 60,
    "locations": [
      "Kancheepuram"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Machine Operator",
      "Production Assistant"
    ],
    "qualifications": [],
    "jobTypes": [
      "Machine Operator",
      "Production Assistant"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 170,
        "jobType": "Machine Operator",
        "location": "Kancheepuram",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 171,
        "jobType": "Production Assistant",
        "location": "Kancheepuram",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 85,
    "boothCode": "CV-085",
    "name": "Praneesha Food And Beverage",
    "initials": "PF",
    "industry": "Retail",
    "totalVacancies": 17,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "~15,000"
    ],
    "roles": [
      "Sales Executive",
      "Trainee"
    ],
    "qualifications": [
      "Below SSLC - Any"
    ],
    "jobTypes": [
      "Sales Executive",
      "Below SSLC - Any",
      "Trainee"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 172,
        "jobType": "Sales Executive",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 173,
        "jobType": "Below SSLC - Any",
        "location": "Madurai",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 174,
        "jobType": "Trainee",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 86,
    "boothCode": "CV-086",
    "name": "SUPER SARAVANA STORES TEX",
    "initials": "SS",
    "industry": "Retail",
    "totalVacancies": 10,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Worker"
    ],
    "qualifications": [],
    "jobTypes": [
      "Worker"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 175,
        "jobType": "Worker",
        "location": "Chennai",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 87,
    "boothCode": "CV-087",
    "name": "VGS ENTERPRISES",
    "initials": "VG",
    "industry": "Other Sectors",
    "totalVacancies": 1100,
    "locations": [
      "Kancheepuram",
      "Krishnagiri"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 176,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 177,
        "jobType": "HSC - Any",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 178,
        "jobType": "Diploma - Any",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 179,
        "jobType": "Under Graduate - Any",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 180,
        "jobType": "Diploma - Any",
        "location": "Krishnagiri",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 181,
        "jobType": "HSC - Any",
        "location": "Kancheepuram",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 88,
    "boothCode": "CV-088",
    "name": "Orris Info Lab",
    "initials": "OI",
    "industry": "IT & Technology",
    "totalVacancies": 500,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Below SSLC - Any",
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Below SSLC - Any",
      "SSLC - Any",
      "HSC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 186,
        "jobType": "Below SSLC - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 187,
        "jobType": "SSLC - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 188,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 189,
        "jobType": "Diploma - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 190,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 89,
    "boothCode": "CV-089",
    "name": "Muthoot Finance Pvt Ltd",
    "initials": "MF",
    "industry": "Banking & Finance",
    "totalVacancies": 150,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [
      "Small and Medium Enterprise Officer"
    ],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Small and Medium Enterprise Officer",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 191,
        "jobType": "Small and Medium Enterprise Officer",
        "location": "Madurai",
        "vacancies": 50,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 224,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 90,
    "boothCode": "CV-090",
    "name": "Vishan Creators",
    "initials": "VC",
    "industry": "Other Sectors",
    "totalVacancies": 9,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "~15,000"
    ],
    "roles": [
      "Sales Executive (Media Org.)"
    ],
    "qualifications": [
      "Under Graduate - Bachelor of Arts - ENGLISH"
    ],
    "jobTypes": [
      "Sales Executive (Media Org.)",
      "Under Graduate - Bachelor of Arts - ENGLISH"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 192,
        "jobType": "Sales Executive (Media Org.)",
        "location": "Madurai",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 194,
        "jobType": "Under Graduate - Bachelor of Arts - ENGLISH",
        "location": "Madurai",
        "vacancies": 4,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 91,
    "boothCode": "CV-091",
    "name": "THE MAFOI FOUNDATION",
    "initials": "TM",
    "industry": "Education",
    "totalVacancies": 20,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Loan Processing Officer",
      "Telecaller"
    ],
    "qualifications": [],
    "jobTypes": [
      "Loan Processing Officer",
      "Telecaller"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 193,
        "jobType": "Loan Processing Officer",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 195,
        "jobType": "Telecaller",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 92,
    "boothCode": "CV-092",
    "name": "Layam Group",
    "initials": "LA",
    "industry": "Other Sectors",
    "totalVacancies": 1000,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Below SSLC - Any",
      "SSLC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Below SSLC - Any",
      "SSLC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 196,
        "jobType": "Below SSLC - Any",
        "location": "Chennai",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 197,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 198,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 199,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 93,
    "boothCode": "CV-093",
    "name": "EFFICACY AMS PVT LTD",
    "initials": "EA",
    "industry": "Other Sectors",
    "totalVacancies": 1160,
    "locations": [
      "Kancheepuram",
      "Chengalpattu",
      "Thiruchirappalli"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "Diploma - Any",
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 200,
        "jobType": "SSLC - Any",
        "location": "Kancheepuram",
        "vacancies": 170,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 201,
        "jobType": "Diploma - Any",
        "location": "Kancheepuram",
        "vacancies": 280,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 202,
        "jobType": "Diploma - Any",
        "location": "Chengalpattu",
        "vacancies": 230,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 203,
        "jobType": "Diploma - Any",
        "location": "Thiruchirappalli",
        "vacancies": 300,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 204,
        "jobType": "Under Graduate - Any",
        "location": "Chengalpattu",
        "vacancies": 180,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 94,
    "boothCode": "CV-094",
    "name": "CREDENCE",
    "initials": "CR",
    "industry": "IT & Technology",
    "totalVacancies": 75,
    "locations": [
      "Erode"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [
      "Digital Marketing Manager",
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Digital Marketing Manager",
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 205,
        "jobType": "Digital Marketing Manager",
        "location": "Erode",
        "vacancies": 25,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 206,
        "jobType": "Business Development Executive",
        "location": "Erode",
        "vacancies": 50,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 95,
    "boothCode": "CV-095",
    "name": "AMATICO BUSINESS SOLUTIONS",
    "initials": "AB",
    "industry": "Other Sectors",
    "totalVacancies": 300,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 207,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 300,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 96,
    "boothCode": "CV-096",
    "name": "RITE CONS SERVICES",
    "initials": "RC",
    "industry": "Other Sectors",
    "totalVacancies": 190,
    "locations": [
      "Chengalpattu"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Trainee"
    ],
    "qualifications": [],
    "jobTypes": [
      "Trainee"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 208,
        "jobType": "Trainee",
        "location": "Chengalpattu",
        "vacancies": 120,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 209,
        "jobType": "Trainee",
        "location": "Chengalpattu",
        "vacancies": 70,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 97,
    "boothCode": "CV-097",
    "name": "SIEGER SPINTECH EQUIPMENTS PVT LTD",
    "initials": "SS",
    "industry": "Engineering",
    "totalVacancies": 45,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "National Trade Certificate (NTC) - Welder",
      "National Trade Certificate (NTC) - Fitter",
      "National Trade Certificate (NTC) - Operator Advanced Machine Tools"
    ],
    "jobTypes": [
      "National Trade Certificate (NTC) - Welder",
      "National Trade Certificate (NTC) - Fitter",
      "National Trade Certificate (NTC) - Operator Advanced Machine Tools"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 210,
        "jobType": "National Trade Certificate (NTC) - Welder",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 211,
        "jobType": "National Trade Certificate (NTC) - Fitter",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 212,
        "jobType": "National Trade Certificate (NTC) - Operator Advanced Machine Tools",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 98,
    "boothCode": "CV-098",
    "name": "SRI SAI POWER AND EQUIPMENTS P LTD",
    "initials": "SS",
    "industry": "Engineering",
    "totalVacancies": 150,
    "locations": [
      "Thiruchirappalli"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Engineer –Power Distribution"
    ],
    "qualifications": [],
    "jobTypes": [
      "Engineer –Power Distribution"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 213,
        "jobType": "Engineer –Power Distribution",
        "location": "Thiruchirappalli",
        "vacancies": 150,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 99,
    "boothCode": "CV-099",
    "name": "JAYASELVA ELECTRONICS",
    "initials": "JE",
    "industry": "Retail",
    "totalVacancies": 15,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "Customer Care Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Customer Care Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 214,
        "jobType": "Customer Care Executive",
        "location": "Madurai",
        "vacancies": 15,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 100,
    "boothCode": "CV-100",
    "name": "KT Motors Pvt Ltd",
    "initials": "KM",
    "industry": "Manufacturing",
    "totalVacancies": 240,
    "locations": [
      "Namakkal",
      "Salem"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "National Apprentice Certificate (NAC) - Mechanic (Motor Vehicle)",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "SSLC - Any"
    ],
    "jobTypes": [
      "National Apprentice Certificate (NAC) - Mechanic (Motor Vehicle)",
      "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 215,
        "jobType": "National Apprentice Certificate (NAC) - Mechanic (Motor Vehicle)",
        "location": "Namakkal",
        "vacancies": 80,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 216,
        "jobType": "Diploma - Diploma In Engineering - MECHANICAL ENGINEERING",
        "location": "Salem",
        "vacancies": 80,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 217,
        "jobType": "SSLC - Any",
        "location": "Salem",
        "vacancies": 80,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 101,
    "boothCode": "CV-101",
    "name": "Sri Vinayaga Associates",
    "initials": "SV",
    "industry": "Other Sectors",
    "totalVacancies": 300,
    "locations": [
      "Kancheepuram"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Any"
    ],
    "jobTypes": [
      "Under Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 218,
        "jobType": "Under Graduate - Any",
        "location": "Kancheepuram",
        "vacancies": 300,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 102,
    "boothCode": "CV-102",
    "name": "REAL TECH SYSTEMS",
    "initials": "RT",
    "industry": "IT & Technology",
    "totalVacancies": 10,
    "locations": [
      "Erode"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING"
    ],
    "jobTypes": [
      "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 219,
        "jobType": "Under Graduate - Bachelor of Engineering / Technology - ELECTRONIC AND COMMUNICATION ENGINEERING",
        "location": "Erode",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 103,
    "boothCode": "CV-103",
    "name": "Aurolab",
    "initials": "AU",
    "industry": "Healthcare",
    "totalVacancies": 237,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any",
      "Under Graduate - Any",
      "Diploma - Diploma In Engineering",
      "Post Graduate - Master of Science - CHEMISTRY"
    ],
    "jobTypes": [
      "HSC - Any",
      "Under Graduate - Any",
      "Diploma - Diploma In Engineering",
      "Post Graduate - Master of Science - CHEMISTRY"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 220,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 30,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 221,
        "jobType": "Under Graduate - Any",
        "location": "Madurai",
        "vacancies": 200,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 222,
        "jobType": "Diploma - Diploma In Engineering",
        "location": "Madurai",
        "vacancies": 5,
        "salary": "~15,000",
        "isQualificationEntry": true
      },
      {
        "sno": 223,
        "jobType": "Post Graduate - Master of Science - CHEMISTRY",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 104,
    "boothCode": "CV-104",
    "name": "Lakshmi Ceraamics",
    "initials": "LC",
    "industry": "Retail",
    "totalVacancies": 26,
    "locations": [
      "Chennai",
      "Madurai",
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Sales Associate",
      "Marketing Manager",
      "Warehouse Associate"
    ],
    "qualifications": [],
    "jobTypes": [
      "Sales Associate",
      "Marketing Manager",
      "Warehouse Associate"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 225,
        "jobType": "Sales Associate",
        "location": "Chennai",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 226,
        "jobType": "Marketing Manager",
        "location": "Madurai",
        "vacancies": 1,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 227,
        "jobType": "Warehouse Associate",
        "location": "Coimbatore",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 105,
    "boothCode": "CV-105",
    "name": "Bandhan Bank",
    "initials": "BB",
    "industry": "Banking & Finance",
    "totalVacancies": 100,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any"
    ],
    "jobTypes": [
      "HSC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 228,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 106,
    "boothCode": "CV-106",
    "name": "Hi Tech Business Corporation",
    "initials": "HT",
    "industry": "Other Sectors",
    "totalVacancies": 22,
    "locations": [
      "Tiruppur"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "ADMIN HR"
    ],
    "qualifications": [],
    "jobTypes": [
      "ADMIN HR"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 229,
        "jobType": "ADMIN HR",
        "location": "Tiruppur",
        "vacancies": 22,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 107,
    "boothCode": "CV-107",
    "name": "CREDIT ACCESS GRAMEEN LTD",
    "initials": "CA",
    "industry": "Banking & Finance",
    "totalVacancies": 44,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any",
      "Post Graduate - Masters of Graduate Commerce",
      "Diploma - Any",
      "Post Graduate - Master of Management - BUSINESS MANAGEMENT"
    ],
    "jobTypes": [
      "HSC - Any",
      "Post Graduate - Masters of Graduate Commerce",
      "Diploma - Any",
      "Post Graduate - Master of Management - BUSINESS MANAGEMENT"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 230,
        "jobType": "HSC - Any",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 231,
        "jobType": "Post Graduate - Masters of Graduate Commerce",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 232,
        "jobType": "Diploma - Any",
        "location": "Madurai",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 233,
        "jobType": "Post Graduate - Master of Management - BUSINESS MANAGEMENT",
        "location": "Madurai",
        "vacancies": 2,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 108,
    "boothCode": "CV-108",
    "name": "BV GROUPS",
    "initials": "BV",
    "industry": "Other Sectors",
    "totalVacancies": 50,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 234,
        "jobType": "SSLC - Any",
        "location": "Madurai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 109,
    "boothCode": "CV-109",
    "name": "J G HOISERY PRIVATE LIMITED",
    "initials": "JG",
    "industry": "Manufacturing",
    "totalVacancies": 135,
    "locations": [
      "Erode"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Supervisor"
    ],
    "qualifications": [
      "Below SSLC - Any",
      "National Trade Certificate (NTC) - Any",
      "HSC - Any",
      "Under Graduate - Any",
      "Post Graduate - Any"
    ],
    "jobTypes": [
      "Supervisor",
      "Below SSLC - Any",
      "National Trade Certificate (NTC) - Any",
      "HSC - Any",
      "Under Graduate - Any",
      "Post Graduate - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 235,
        "jobType": "Supervisor",
        "location": "Erode",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 236,
        "jobType": "Below SSLC - Any",
        "location": "Erode",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 237,
        "jobType": "National Trade Certificate (NTC) - Any",
        "location": "Erode",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 238,
        "jobType": "HSC - Any",
        "location": "Erode",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 239,
        "jobType": "Under Graduate - Any",
        "location": "Erode",
        "vacancies": 20,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 240,
        "jobType": "Post Graduate - Any",
        "location": "Erode",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 110,
    "boothCode": "CV-110",
    "name": "Virrudheeswara Engineering Services",
    "initials": "VE",
    "industry": "Engineering",
    "totalVacancies": 50,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any"
    ],
    "jobTypes": [
      "Diploma - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 241,
        "jobType": "Diploma - Any",
        "location": "Coimbatore",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 111,
    "boothCode": "CV-111",
    "name": "JOVEE HUMAN SOLUTIONS PRIVATE LIMITED",
    "initials": "JH",
    "industry": "Manufacturing",
    "totalVacancies": 400,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Assembly Line Machine Setter"
    ],
    "qualifications": [],
    "jobTypes": [
      "Assembly Line Machine Setter"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 242,
        "jobType": "Assembly Line Machine Setter",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 243,
        "jobType": "Assembly Line Machine Setter",
        "location": "Chennai",
        "vacancies": 200,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 112,
    "boothCode": "CV-112",
    "name": "JAIKRISHNAA AUTOSALES PVT LTD",
    "initials": "JA",
    "industry": "Manufacturing",
    "totalVacancies": 20,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [
      "Technician",
      "Service Advisor"
    ],
    "qualifications": [],
    "jobTypes": [
      "Technician",
      "Service Advisor"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 244,
        "jobType": "Technician",
        "location": "Coimbatore",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 266,
        "jobType": "Service Advisor",
        "location": "Coimbatore",
        "vacancies": 5,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 113,
    "boothCode": "CV-113",
    "name": "Vinsup Infotech Private Limited",
    "initials": "VI",
    "industry": "IT & Technology",
    "totalVacancies": 50,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [
      "COMPUTER OPERATOR"
    ],
    "qualifications": [],
    "jobTypes": [
      "COMPUTER OPERATOR"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 245,
        "jobType": "COMPUTER OPERATOR",
        "location": "Madurai",
        "vacancies": 50,
        "salary": "~15,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 114,
    "boothCode": "CV-114",
    "name": "Ad Inn Advertising Pvt Ltd",
    "initials": "AI",
    "industry": "Other Sectors",
    "totalVacancies": 50,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any"
    ],
    "jobTypes": [
      "SSLC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 246,
        "jobType": "SSLC - Any",
        "location": "Madurai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 115,
    "boothCode": "CV-115",
    "name": "Feal Industries Pvt Ltd",
    "initials": "FI",
    "industry": "Manufacturing",
    "totalVacancies": 17,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "~15,000",
      "15,000 - 25,000"
    ],
    "roles": [
      "Production Assistant",
      "welder",
      "Quality assurance Manager",
      "ADMIN HR"
    ],
    "qualifications": [],
    "jobTypes": [
      "Production Assistant",
      "welder",
      "Quality assurance Manager",
      "ADMIN HR"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 247,
        "jobType": "Production Assistant",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "~15,000",
        "isQualificationEntry": false
      },
      {
        "sno": 248,
        "jobType": "welder",
        "location": "Madurai",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 258,
        "jobType": "Quality assurance Manager",
        "location": "Madurai",
        "vacancies": 1,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 259,
        "jobType": "ADMIN HR",
        "location": "Madurai",
        "vacancies": 1,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 116,
    "boothCode": "CV-116",
    "name": "Kondaas Automation Private Limited",
    "initials": "KA",
    "industry": "Engineering",
    "totalVacancies": 20,
    "locations": [
      "Coimbatore",
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Electrical Technician",
      "Service Engineer"
    ],
    "qualifications": [],
    "jobTypes": [
      "Electrical Technician",
      "Service Engineer"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 249,
        "jobType": "Electrical Technician",
        "location": "Coimbatore",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 250,
        "jobType": "Service Engineer",
        "location": "Madurai",
        "vacancies": 10,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 117,
    "boothCode": "CV-117",
    "name": "Vardhman Yarns and Threads Ltd",
    "initials": "VY",
    "industry": "Manufacturing",
    "totalVacancies": 100,
    "locations": [
      "Erode"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "Under Graduate - Bachelor of Arts"
    ],
    "jobTypes": [
      "Under Graduate - Bachelor of Arts"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 251,
        "jobType": "Under Graduate - Bachelor of Arts",
        "location": "Erode",
        "vacancies": 100,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 118,
    "boothCode": "CV-118",
    "name": "BG NAIDU SWEETS PVT LTD",
    "initials": "BN",
    "industry": "Retail",
    "totalVacancies": 15,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Sales Associate"
    ],
    "qualifications": [],
    "jobTypes": [
      "Sales Associate"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 252,
        "jobType": "Sales Associate",
        "location": "Madurai",
        "vacancies": 15,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 119,
    "boothCode": "CV-119",
    "name": "LIFE CARE",
    "initials": "LC",
    "industry": "Healthcare",
    "totalVacancies": 32,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "25,000 - 50,000"
    ],
    "roles": [],
    "qualifications": [
      "HSC - Any"
    ],
    "jobTypes": [
      "HSC - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 253,
        "jobType": "HSC - Any",
        "location": "Coimbatore",
        "vacancies": 32,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 120,
    "boothCode": "CV-120",
    "name": "Randeons Engineering and services Pvt ltd",
    "initials": "RE",
    "industry": "Engineering",
    "totalVacancies": 150,
    "locations": [
      "Chennai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [],
    "qualifications": [
      "SSLC - Any",
      "Under Graduate - Any",
      "Diploma - Any"
    ],
    "jobTypes": [
      "SSLC - Any",
      "Under Graduate - Any",
      "Diploma - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 254,
        "jobType": "SSLC - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 255,
        "jobType": "Under Graduate - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      },
      {
        "sno": 256,
        "jobType": "Diploma - Any",
        "location": "Chennai",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": true
      }
    ]
  },
  {
    "id": 121,
    "boothCode": "CV-121",
    "name": "VIP CITY",
    "initials": "VC",
    "industry": "Other Sectors",
    "totalVacancies": 30,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 257,
        "jobType": "Business Development Executive",
        "location": "Madurai",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 122,
    "boothCode": "CV-122",
    "name": "Teamlease Services Ltd",
    "initials": "TE",
    "industry": "Other Sectors",
    "totalVacancies": 250,
    "locations": [
      "Krishnagiri"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Trainee"
    ],
    "qualifications": [],
    "jobTypes": [
      "Trainee"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 260,
        "jobType": "Trainee",
        "location": "Krishnagiri",
        "vacancies": 250,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 123,
    "boothCode": "CV-123",
    "name": "GENN AUTOMATION",
    "initials": "GA",
    "industry": "Engineering",
    "totalVacancies": 38,
    "locations": [
      "Coimbatore"
    ],
    "salaries": [
      "15,000 - 25,000",
      "25,000 - 50,000"
    ],
    "roles": [
      "Production Assistant",
      "Auto CAD Designer",
      "Sales Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Production Assistant",
      "Auto CAD Designer",
      "Sales Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 261,
        "jobType": "Production Assistant",
        "location": "Coimbatore",
        "vacancies": 30,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 262,
        "jobType": "Auto CAD Designer",
        "location": "Coimbatore",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      },
      {
        "sno": 263,
        "jobType": "Sales Executive",
        "location": "Coimbatore",
        "vacancies": 3,
        "salary": "25,000 - 50,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 124,
    "boothCode": "CV-124",
    "name": "HINDUSTAN POWER LINKS",
    "initials": "HP",
    "industry": "Engineering",
    "totalVacancies": 50,
    "locations": [
      "Thanjavur"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Business Development Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Business Development Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 264,
        "jobType": "Business Development Executive",
        "location": "Thanjavur",
        "vacancies": 50,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 125,
    "boothCode": "CV-125",
    "name": "Super Transports Pvt Ltd",
    "initials": "ST",
    "industry": "Other Sectors",
    "totalVacancies": 5,
    "locations": [
      "Madurai"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Sales Executive"
    ],
    "qualifications": [],
    "jobTypes": [
      "Sales Executive"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 265,
        "jobType": "Sales Executive",
        "location": "Madurai",
        "vacancies": 5,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 126,
    "boothCode": "CV-126",
    "name": "Astron business corporation",
    "initials": "AB",
    "industry": "Other Sectors",
    "totalVacancies": 18,
    "locations": [
      "Tiruppur"
    ],
    "salaries": [
      "15,000 - 25,000"
    ],
    "roles": [
      "Quality assurance Manager"
    ],
    "qualifications": [],
    "jobTypes": [
      "Quality assurance Manager"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 267,
        "jobType": "Quality assurance Manager",
        "location": "Tiruppur",
        "vacancies": 18,
        "salary": "15,000 - 25,000",
        "isQualificationEntry": false
      }
    ]
  },
  {
    "id": 127,
    "boothCode": "CV-127",
    "name": "SSM fine yarn Pvt Ltd",
    "initials": "SF",
    "industry": "Manufacturing",
    "totalVacancies": 20,
    "locations": [
      "Dindigul"
    ],
    "salaries": [
      "~15,000"
    ],
    "roles": [],
    "qualifications": [
      "Diploma - Any"
    ],
    "jobTypes": [
      "Diploma - Any"
    ],
    "experience": "Not specified",
    "contact": "Not specified",
    "openings": [
      {
        "sno": 268,
        "jobType": "Diploma - Any",
        "location": "Dindigul",
        "vacancies": 20,
        "salary": "~15,000",
        "isQualificationEntry": true
      }
    ]
  }
];
