export default {
  register() {},

  async bootstrap({ strapi }) {
    console.log('--- STRAPI 5 BOOTSTRAP SEED STARTING ---');
    
    try {
      // 0. MAKE COLLECTIONS PUBLIC (Fixes the "No courses found" issue caused by API Token)
      const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' },
      });

      if (publicRole) {
        const typesToPublic = [
          'api::course.course',
          'api::committee.committee',
          'api::gallery.gallery',
          'api::blog.blog'
        ];

        for (const uid of typesToPublic) {
          // Grant find and findOne to public
          const actions = ['find', 'findOne'];
          for (const action of actions) {
            const permissionExists = await strapi.query('plugin::users-permissions.permission').findOne({
              where: { role: publicRole.id, action: `${uid}.${action}` }
            });
            if (!permissionExists) {
              await strapi.query('plugin::users-permissions.permission').create({
                data: {
                  action: `${uid}.${action}`,
                  role: publicRole.id,
                },
              });
            }
          }
        }
        console.log('--- PUBLIC PERMISSIONS GRANTED ---');
      }

      // 1. Clear and Seed Committees
      const existingCommittees = await strapi.db.query('api::committee.committee').findMany({});
      for (const comm of existingCommittees) {
        await strapi.documents('api::committee.committee').delete({ documentId: comm.documentId });
      }

      const committees: any[] = [
        {
          title: "Anti-Ragging Committee", 
          slug: "antiragging", 
          description: "Official committee for preventing ragging on campus and maintaining a safe environment.",
          order: 1,
          orderMeta: {
            office: "Office of the Principal, MIT Polytechnic College",
            subject: "Anti-ragging committee constitution order",
          },
          members: [
            { sno: "1", name: "Mr. S. Dineshkumar", designation: "Principal", role: "Committee Chairman" },
            { sno: "2", name: "Mr. P. Ramakrishnan", designation: "Faculty Member", role: "Member-Coordinator" },
            { sno: "3", name: "Mr. S. Kumar", designation: "Faculty Member", role: "Member" },
            { sno: "4", name: "Ms. R. Vaishnavi", designation: "Faculty Member", role: "Member" },
            { sno: "5", name: "C. Manikandan", designation: "III Year DME", role: "Student Member" },
            { sno: "6", name: "K. Vishal", designation: "III Year DEEE", role: "Student Member" }
          ],
          squad: [
            { sno: "1", name: "Mr. G. Paranjothi", designation: "Physical Director", role: "Anti-Ragging Squad Head" },
            { sno: "2", name: "Mr. G. Anbukani", designation: "Faculty Member", role: "Anti-Ragging Squad Member" }
          ],
          responsibilities: [
            { point: "Create awareness on the evils of ragging and the punishment that will be imposed." },
            { point: "Arrange frequent student meetings to convey the message among the students." },
            { point: "Ensure committee members are easily approachable by students." },
            { point: "Initiate immediate action in the event of any incident." },
            { point: "Submit monthly reports and maintain records." },
            { point: "Vigilance over every nook and corner of the campus." }
          ],
          overviewItems: [
            { title: "Campus Safety Focus", text: "Maintains a safe, respectful, and secure campus atmosphere." },
            { title: "Academic Year Coverage", text: "Functions throughout the notified term of service." },
            { title: "Approachable Support", text: "Easily accessible for any ragging-related concern." },
            { title: "Immediate Action", text: "Emphasis on quick reporting and prompt intervention." }
          ],
          circulation: [
            { point: "All HODs" },
            { point: "Notice Board" },
            { point: "File" }
          ]
        },
        {
          title: "Grievance Redressal Cell", 
          slug: "grievance", 
          description: "Committee for student support, fair review, and timely institutional response.",
          order: 2,
          members: [
            { sno: "1", name: "Dr. S. Dineshkumar", designation: "Principal", role: "Chairperson" },
            { sno: "2", name: "Thiru S. Johnpal", designation: "HOD", role: "Coordinator" },
            { sno: "3", name: "Thiru S. John Joseph", designation: "HOD", role: "Member" },
            { sno: "4", name: "Thiru K. Sarathkumar", designation: "HOD", role: "Member" },
            { sno: "5", name: "Tmt. B. Malathi", designation: "HOD", role: "Member" }
          ],
          overviewItems: [
            { title: "Purpose of the Cell", text: "Aims to look into complaints lodged by any student and redress them." },
            { title: "Institutional Intent", text: "Resolves student grievances in academic and non-academic matters." },
            { title: "Supportive Environment", text: "Strengthens the bond between students and the institution." },
            { title: "Timely Attention", text: "Addressed within a reasonable period through an internal mechanism." }
          ],
          objectives: [
            { point: "To settle grievances within a reasonable time period." },
            { point: "To strengthen student-institution bonds." },
            { point: "To provide support for academic and non-academic concerns." }
          ],
          mechanismItems: [
            { point: "Considers individual grievances of a specific nature." },
            { point: "Direct committee review and prompt action." },
            { point: "Mediation between parties if required." }
          ],
          grievanceChannels: [
            { point: "Online Grievance Redressal Portal: www.rajajipolytech.com/Grievance" },
            { point: "Grievance contact e-mail: mitpalmal@gmail.com" },
            { point: "Physical grievance and suggestion box." }
          ],
          mattersHandled: [
            { title: "Academic Concerns", text: "Issues connected to study environment and academic support." },
            { title: "Non-Academic Concerns", text: "Matters affecting student welfare and facilities." }
          ],
          studentAssurance: [
            { point: "Grievances are never ignored." },
            { point: "Transparent handling with internal support." }
          ]
        },
        {
          title: "Internal Complaints Committee", 
          slug: "complaints", 
          description: "Established to address prevention, prohibition, and redressal of sexual harassment.",
          order: 3,
          members: [
            { sno: "1", name: "Tmt. T. Shanthi", designation: "Senior Lecturer", role: "Chairperson" },
            { sno: "2", name: "Tmt. B. Malathi", designation: "HOD", role: "Member" },
            { sno: "3", name: "Tmt. P. Dhanalakshmi", designation: "HOD", role: "Member" },
            { sno: "4", name: "Tmt. M. Minupriyanga", designation: "Lecturer", role: "Member" },
            { sno: "5", name: "Ms. R. Vaishnavi", designation: "Lecturer", role: "Member" },
            { sno: "6", name: "Selvi R. Kavina", designation: "Student", role: "Student Member" },
            { sno: "7", name: "Selvi N. Prema", designation: "Student", role: "Student Member" },
            { sno: "8", name: "Selvi Deepa", designation: "Student", role: "Student Member" }
          ],
          overviewItems: [
            { title: "Purpose", text: "Prevention, prohibition and redressal of sexual harassment of women employees and students." },
            { title: "Regulatory Basis", text: "Constituted in line with Section 4 of the AICTE Regulations, 2016." },
            { title: "Zero Tolerance", text: "The institution maintains a zero tolerance policy towards sexual harassment." }
          ],
          responsibilities: [
            { point: "Publicly notify and commit to zero tolerance policy." },
            { point: "Hold training programs and workshops for awareness." },
            { point: "Ensuring the body remains bound by applicable regulations." }
          ],
          supportFocus: [
            { point: "Safe and respectful learning environment." },
            { point: "Timely complaint handling and fair redressal." }
          ]
        },
        {
          title: "SC/ST Committee", 
          slug: "scst", 
          description: "Committee for Scheduled Caste and Scheduled Tribe student support.",
          order: 4,
          members: [
            { sno: "1", name: "Dr. S. Dineshkumar", designation: "Principal", role: "Chairman" },
            { sno: "2", name: "Mr. G. Paranjothi", designation: "Lecturer / EEE", role: "Coordinator" },
            { sno: "3", name: "Mr. S. John Joseph", designation: "HOD", role: "Member" },
            { sno: "4", name: "Mr. K. Sarathkumar", designation: "HOD", role: "Member" },
            { sno: "5", name: "Tmt. B. Malathi", designation: "HOD", role: "Member" }
          ],
          overviewItems: [
            { title: "Support Mechanism", text: "Provides a clear institutional pathway for SC/ST student support." },
            { title: "Guidance", text: "Names responsible persons for guidance and representation." }
          ],
          keyPoints: [
            { point: "Effective implementation of reservation policy." },
            { point: "Counseling and guidance for SC/ST students." }
          ],
          responsibilities: [
            { point: "Monitoring of the implementation of scholarship schemes." },
            { point: "Addressing complaints of SC/ST students promptly." }
          ],
          supportFocus: [
            { point: "Scholarship guidance." },
            { point: "Academic and moral support." }
          ]
        },
        {
          title: "Vishaka Committee", 
          slug: "harassment", 
          description: "Sexual harassment prevention and redressal committee (Sexual Harassment Redressal Committee).",
          order: 5,
          members: [
            { sno: "1", name: "Tmt. B. Malathi", designation: "HOD / EEE", role: "Chairperson" },
            { sno: "2", name: "Tmt. T. Shanthi", designation: "Lecturer / Physics", role: "Member-Coordinator" },
            { sno: "3", name: "Tmt. M. Geetha", designation: "Faculty Member", role: "Member" },
            { sno: "4", name: "Tmt. R. Vanitha", designation: "Faculty Member", role: "Member" },
            { sno: "5", name: "Tmt. P. Selvi", designation: "Non-Teaching Staff", role: "Member" }
          ],
          overviewItems: [
            { title: "Campus Ambience", text: "Focuses on women and girl student grievance support." },
            { title: "Institutional Pathway", text: "Creates a formal pathway to raise concerns and get response." }
          ],
          responsibilities: [
            { point: "Monthly reporting and recorded minutes." },
            { point: "Conducting inquiries with privacy and seriousness." }
          ],
          supportFocus: [
            { point: "Grievance handling." },
            { point: "Sensitive counseling support." }
          ]
        }
      ];

      for (const comm of committees) {
        await strapi.documents('api::committee.committee').create({ 
          data: comm,
          status: 'published' 
        });
      }

      // 2. Clear and Seed Courses
      const existingCourses = await strapi.db.query('api::course.course').findMany({});
      for (const course of existingCourses) {
        await strapi.documents('api::course.course').delete({ documentId: course.documentId });
      }

      const courses: any[] = [
        {
          title: "Diploma in EEE (DEEE)", slug: "deee", category: "Diploma",
          shortTitle: "DEEE", description: "Electrical and Electronics Engineering",
          overview: "The DEEE program builds a strong foundation in electrical circuits, machines, wiring systems, and electronics.",
          highlights: "- Electrical circuit fundamentals\n- Practical lab work\n- Core electronics\n- Power and maintenance careers",
          eligibility: "- 10th pass or equivalent\n- Interest in electrical systems",
          curriculum: "- Basic electrical engineering\n- Electronics and digital systems\n- Electrical machines\n- Workshop training",
          careerPaths: "- Electrical technician\n- Maintenance assistant\n- Field service support",
          seats: 60, semesters: 6, duration: "3 Years", price: 40000, priceLabel: "40,000", accent: "Electrical systems and power training"
        },
        {
          title: "Diploma in Mechanical (DME)", slug: "dme", category: "Diploma",
          shortTitle: "DME", description: "Mechanical Engineering",
          overview: "The DME course focuses on the principles of machines, manufacturing, thermal systems, and workshop practice.",
          highlights: "- Workshop practice and machine tools\n- Thermal engineering\n- Mechanical drawing and CAD\n- Maintenance and fabrication",
          eligibility: "- 10th pass or equivalent\n- Interest in machines",
          curriculum: "- Engineering mechanics\n- Strength of materials\n- Manufacturing processes\n- Workshop tech",
          careerPaths: "- Mechanical technician\n- Production assistant\n- Maintenance support",
          seats: 60, semesters: 6, duration: "3 Years", price: 40000, priceLabel: "40,000", accent: "Machines, fabrication, and industry practice"
        },
        {
          title: "Diploma in AI & ML", slug: "aiml", category: "Diploma",
          shortTitle: "AI & ML", description: "Artificial Intelligence and Machine Learning",
          overview: "The AI & ML diploma introduces students to computing foundations, data handling, and machine learning concepts.",
          highlights: "- Programming fundamentals\n- Data handling\n- AI tools and projects\n- Software and analytics",
          eligibility: "- 10th pass or equivalent\n- Interest in technology",
          curriculum: "- Programming basics\n- Data structures\n- Machine learning foundations\n- Project work",
          careerPaths: "- Junior programmer\n- Data assistant\n- AI trainee",
          seats: 60, semesters: 6, duration: "3 Years", price: 40000, priceLabel: "40,000", accent: "Digital skills for the modern technology sector"
        },
        {
          title: "Diploma in DMLT", slug: "dmlt", category: "Diploma",
          shortTitle: "DMLT", description: "Medical Laboratory Technology",
          overview: "The DMLT program trains students in medical laboratory procedures, diagnostic methods, and laboratory safety.",
          highlights: "- Lab testing and diagnostics\n- Sample collection\n- Biochemistry and pathology\n- Clinical lab safety",
          eligibility: "- 10th pass or equivalent\n- Interest in laboratory work",
          curriculum: "- Clinical lab techniques\n- Pathological and microbiology\n- Biochemistry basics\n- Instrumentation",
          careerPaths: "- Lab technician\n- Diagnostic assistant\n- Hospital lab support",
          seats: 60, semesters: 6, duration: "3 Years", price: 40000, priceLabel: "40,000", accent: "Healthcare diagnostics and laboratory training"
        },
        {
          title: "Diploma in EV Technology", slug: "ev-tech", category: "Diploma",
          shortTitle: "EV Tech", description: "Electrical Vehicle Technology",
          overview: "The EV Technology diploma focuses on electric vehicle systems, batteries, charging infrastructure, and motors.",
          highlights: "- Battery and charging system\n- Motor drive and electronics\n- EV maintenance and diagnosis\n- Sustainability skills",
          eligibility: "- 10th pass or equivalent\n- Interest in automotive systems",
          curriculum: "- Electric vehicle architecture\n- Battery management\n- Motor drives\n- Vehicle maintenance",
          careerPaths: "- EV service technician\n- Battery support assistant\n- Workshop technician",
          seats: 60, semesters: 6, duration: "3 Years", price: 40000, priceLabel: "40,000", accent: "Modern electric mobility and service skills"
        },
        {
          title: "Wireman", slug: "wireman", category: "ITI",
          shortTitle: "Wireman", description: "Industrial Training in Wiring",
          overview: "The Wireman trade focuses on domestic and industrial wiring, electrical safety, and installation work.",
          highlights: "- Domestic and industrial wiring\n- Electrical installation\n- Safety standards\n- Hands-on trade skills",
          eligibility: "- 8th or 10th pass\n- Interest in electrical work",
          curriculum: "- Electrical tools\n- Installation methods\n- Safety procedures\n- Workshop practice",
          careerPaths: "- Wireman technician\n- Maintenance worker\n- Installation assistant",
          seats: 24, semesters: 2, duration: "2 Years", price: 30000, priceLabel: "30,000", accent: "Electrical wiring and installation skills"
        },
        {
          title: "Surveyor", slug: "surveyor", category: "ITI",
          shortTitle: "Surveyor", description: "Land Surveying Training",
          overview: "The Surveyor trade trains students in measurement, leveling, land mapping, and field survey methods.",
          highlights: "- Land measurement and leveling\n- Field survey tools\n- Site documentation\n- Outdoor training",
          eligibility: "- 8th or 10th pass\n- Interest in field work",
          curriculum: "- Survey instruments\n- Chain and compass survey\n- Leveling and plotting\n- Field practice",
          careerPaths: "- Survey assistant\n- Field measurement technician\n- Site documentation support",
          seats: 24, semesters: 2, duration: "2 Years", price: 40000, priceLabel: "40,000", accent: "Field surveying and land measurement"
        },
        {
          title: "COPA", slug: "copa", category: "ITI",
          shortTitle: "COPA", description: "Computer Operator and Programming Assistant",
          overview: "The COPA trade gives students practical computer literacy, office software experience, and digital workplace skills.",
          highlights: "- Computer operation and office apps\n- Programming basics\n- Documentation and data entry\n- Digital support skills",
          eligibility: "- 8th or 10th pass\n- Interest in computers",
          curriculum: "- Computer fundamentals\n- MS Office\n- Programming basics\n- Documentation",
          careerPaths: "- Computer operator\n- Office assistant\n- Data entry support",
          seats: 60, semesters: 2, duration: "2 Years", price: 20000, priceLabel: "20,000", accent: "Computing, office tools, and digital support"
        }
      ];

      for (const course of courses) {
        await strapi.documents('api::course.course').create({ 
          data: course,
          status: 'published' 
        });
      }

      console.log('--- STRAPI 5 BOOTSTRAP FINISHED SUCCESS --');
    } catch (err) { 
      console.error('BOOTSTRAP SEED ERROR:', err); 
    }
  },
};
