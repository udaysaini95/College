export type Course = {
  id: number;
  collegeName: string;
  courseName: string;
  fees: number; // annual fees in INR
};

export const courses: Course[] = [
  // Computer Science
  { id: 1,  collegeName: "IIT Delhi",              courseName: "Computer Science Engineering",  fees: 200000 },
  { id: 2,  collegeName: "IIT Bombay",             courseName: "Computer Science Engineering",  fees: 220000 },
  { id: 3,  collegeName: "NIT Trichy",             courseName: "Computer Science Engineering",  fees: 130000 },
  { id: 4,  collegeName: "BITS Pilani",            courseName: "Computer Science Engineering",  fees: 450000 },
  { id: 5,  collegeName: "VIT Vellore",            courseName: "Computer Science Engineering",  fees: 195000 },
  { id: 6,  collegeName: "Amity University",       courseName: "Computer Science Engineering",  fees: 160000 },

  // MBA
  { id: 7,  collegeName: "IIM Ahmedabad",          courseName: "MBA",                           fees: 2300000 },
  { id: 8,  collegeName: "IIM Bangalore",          courseName: "MBA",                           fees: 2400000 },
  { id: 9,  collegeName: "XLRI Jamshedpur",        courseName: "MBA",                           fees: 1800000 },
  { id: 10, collegeName: "SP Jain School of Management", courseName: "MBA",                    fees: 1600000 },
  { id: 11, collegeName: "MDI Gurgaon",            courseName: "MBA",                           fees: 1900000 },

  // Data Science
  { id: 12, collegeName: "IIT Madras",             courseName: "Data Science",                  fees: 210000 },
  { id: 13, collegeName: "IIIT Hyderabad",         courseName: "Data Science",                  fees: 250000 },
  { id: 14, collegeName: "Manipal University",     courseName: "Data Science",                  fees: 180000 },
  { id: 15, collegeName: "Symbiosis Institute of Technology", courseName: "Data Science",       fees: 195000 },

  // Mechanical Engineering
  { id: 16, collegeName: "IIT Kharagpur",          courseName: "Mechanical Engineering",        fees: 205000 },
  { id: 17, collegeName: "NIT Warangal",           courseName: "Mechanical Engineering",        fees: 125000 },
  { id: 18, collegeName: "SRM Institute",          courseName: "Mechanical Engineering",        fees: 175000 },

  // Civil Engineering
  { id: 19, collegeName: "IIT Roorkee",            courseName: "Civil Engineering",             fees: 198000 },
  { id: 20, collegeName: "NIT Calicut",            courseName: "Civil Engineering",             fees: 120000 },
  { id: 21, collegeName: "Thapar University",      courseName: "Civil Engineering",             fees: 190000 },

  // Medical / MBBS
  { id: 22, collegeName: "AIIMS New Delhi",        courseName: "MBBS",                          fees: 10000  },
  { id: 23, collegeName: "Kasturba Medical College", courseName: "MBBS",                        fees: 400000 },
  { id: 24, collegeName: "Maulana Azad Medical College", courseName: "MBBS",                   fees: 5000   },

  // Electronics Engineering
  { id: 25, collegeName: "IIT Hyderabad",          courseName: "Electronics Engineering",       fees: 215000 },
  { id: 26, collegeName: "NIT Surathkal",          courseName: "Electronics Engineering",       fees: 128000 },
  { id: 27, collegeName: "Jadavpur University",    courseName: "Electronics Engineering",       fees: 50000  },
];
