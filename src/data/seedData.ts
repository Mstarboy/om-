import {
  ActivityItem,
  Announcement,
  CampusEvent,
  Listing,
  NotificationItem,
  UserProfile,
} from '../types/campus';

export const MEDIA_ASSETS = {
  heroBanner: '/src/assets/images/campus_hero_banner_1795762307233.jpg',
  studentAvatar: '/src/assets/images/avatar_om_profile_1795763538945.jpg',
  eventSpotlight: '/src/assets/images/campus_event_tech_1795762308328.jpg',
  servicesHub: '/src/assets/images/campus_services_hub_1795762307687.jpg',
} as const;

export const INITIAL_USER: UserProfile = {
  name: 'Om Prasad Kushwaha',
  email: 'omkushwaha308@gmail.com',
  role: 'student',
  studentId: 'DGU-2024-CS118',
  residence: 'Himalaya Hostel · Block B',
  program: 'B.Tech Computer Science',
  semester: 'Semester V',
  signedIn: true,
};

/**
 * Preserves all 7 original live DGU CampusConnect listings verbatim,
 * alongside additional verified local providers and pending community
 * submissions for the Admin Operations Queue.
 */
export const INITIAL_LISTINGS: Listing[] = [
  {
    listing_id: 'demo-1',
    business_name: 'FreshFold Laundry',
    category: 'Laundry & Dry Cleaning',
    description:
      'Same-day wash, fold and dry-cleaning for hostel residents. Doorstep pickup from DGU Gate 2 and hostel lobbies every morning and evening.',
    location: 'DGU Gate 2',
    price_range: '₹60–₹180',
    phone: '+919897104211',
    whatsapp: '+919897104211',
    availability: '8 AM – 9 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Hostel Committee',
    student_note: 'Monthly student wash-and-iron packs available on request.',
    created_at: '2026-10-16T05:16:18.786118+00:00',
  },
  {
    listing_id: 'demo-2',
    business_name: 'Campus Copy Corner',
    category: 'Printing & Photocopy',
    description:
      'Fast prints, spiral binding, project report lamination, and colour photocopies near the academic block. WhatsApp PDF forwarding supported for zero wait time.',
    location: 'Doon Valley Road',
    price_range: '₹1–₹120',
    phone: '+919897215402',
    whatsapp: '+919897215402',
    availability: '8 AM – 8 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Student Affairs',
    student_note: 'Bulk thesis and lab record printing discounts for 50+ pages.',
    created_at: '2026-10-16T05:16:18.786129+00:00',
  },
  {
    listing_id: 'demo-3',
    business_name: 'The Study Shelf',
    category: 'Stationery & Books',
    description:
      'Notes, engineering drawing instruments, reference textbooks, and semester essentials delivered around campus and nearby PGs.',
    location: 'DGU Market',
    price_range: '₹20–₹650',
    phone: '+919897326503',
    whatsapp: '+919897326503',
    availability: '9 AM – 8 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Campus Council',
    student_note: 'Second-hand semester book buyback available each term.',
    created_at: '2026-10-16T05:16:18.786132+00:00',
  },
  {
    listing_id: 'demo-4',
    business_name: 'Ghar Ka Dabba',
    category: 'Food & Tiffin Services',
    description:
      'Comforting home-style vegetarian tiffins made fresh for busy student schedules. Rotating weekly North Indian menu with flexible skip-day credits.',
    location: 'Bidholi PG Lane',
    price_range: '₹90–₹140 / meal',
    phone: '+919897437604',
    whatsapp: '+919897437604',
    availability: '11 AM – 10 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'PG Residents Network',
    student_note: 'Trial meal available before subscribing to monthly tiffin plans.',
    created_at: '2026-10-16T05:16:18.786134+00:00',
  },
  {
    listing_id: 'demo-5',
    business_name: 'FixPoint Mobile Care',
    category: 'Mobile & Electronics Repair',
    description:
      'Reliable screen, battery, charging port, and laptop repairs with clear upfront estimates. Same-day turnaround for common smartphone issues.',
    location: 'Prem Nagar',
    price_range: '₹150–₹2,500',
    phone: '+919897548705',
    whatsapp: '+919897548705',
    availability: '10 AM – 7 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Tech Club',
    student_note: 'Free diagnostic check when you show your DGU student ID.',
    created_at: '2026-10-16T05:16:18.786138+00:00',
  },
  {
    listing_id: 'demo-6',
    business_name: 'Doon Ride Share',
    category: 'Transportation',
    description:
      'Pre-booked shared cabs and autos between DGU Campus, ISBT Dehradun, railway station, Jolly Grant airport, and nearby PG clusters.',
    location: 'DGU Campus',
    price_range: '₹80–₹450',
    phone: '+919897659806',
    whatsapp: '+919897659806',
    availability: '6 AM – 11 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Campus Mobility Desk',
    student_note: 'Early morning train and flight pickups can be booked the night before.',
    created_at: '2026-10-16T05:16:18.786140+00:00',
  },
  {
    listing_id: 'demo-7',
    business_name: 'Hostel Help Desk',
    category: 'Other Local Services',
    description:
      'Local errands, courier parcel holding, room shifting assistance, and essential maintenance services coordinated for DGU students.',
    location: 'DGU Hostel Road',
    price_range: '₹50–₹300',
    phone: '+919897760907',
    whatsapp: '+919897760907',
    availability: '9 AM – 9 PM',
    status: 'approved',
    is_demo: true,
    verified_by: 'Hostel Committee',
    student_note: 'Helpful for semester-end luggage storage and carton packing.',
    created_at: '2026-10-16T05:16:18.786142+00:00',
  },
  {
    listing_id: 'dgu-8',
    business_name: 'Shivalik Cycle & Scooter Hub',
    category: 'Transportation',
    description:
      'Hourly and monthly bicycle rentals, puncture repairs, and two-wheeler servicing right outside Bidholi Crossing.',
    location: 'Bidholi Crossing',
    price_range: '₹40–₹900',
    phone: '+919897871008',
    whatsapp: '+919897871008',
    availability: '7:30 AM – 8:30 PM',
    status: 'approved',
    verified_by: 'Campus Council',
    student_note: 'Helmets and cable locks included with weekly rentals.',
    created_at: '2026-11-04T09:30:00.000Z',
  },
  {
    listing_id: 'dgu-9',
    business_name: 'Nanda Devi Tiffin Kitchen',
    category: 'Food & Tiffin Services',
    description:
      'High-protein student meal boxes, sprouts bowls, and late-evening study snacks delivered straight to DGU hostels.',
    location: 'Pondha Main Road',
    price_range: '₹110–₹180 / meal',
    phone: '+919897982109',
    whatsapp: '+919897982109',
    availability: '8 AM – 11:30 PM',
    status: 'approved',
    verified_by: 'PG Residents Network',
    student_note: 'Exam-week midnight snack combos available after 9 PM.',
    created_at: '2026-11-11T14:20:00.000Z',
  },
  {
    listing_id: 'sub-101',
    business_name: 'QuickPress Steam & Iron',
    category: 'Laundry & Dry Cleaning',
    description:
      'Express steam ironing for placement interviews, blazer dry-cleaning, and hostel floor pickup within 2 hours.',
    location: 'DGU Gate 1 Arcade',
    price_range: '₹25–₹220',
    phone: '+919812340011',
    whatsapp: '+919812340011',
    availability: '7 AM – 9:30 PM',
    status: 'pending',
    student_note: 'Submitted by Rajeev Negi · Local provider application.',
    created_at: '2026-11-25T16:10:00.000Z',
  },
  {
    listing_id: 'sub-102',
    business_name: 'ByteCraft Laptop Clinic',
    category: 'Mobile & Electronics Repair',
    description:
      'SSD upgrades, RAM installation, hinge repairs, and thermal paste cleaning for student laptops before end-term projects.',
    location: 'Prem Nagar Chowk',
    price_range: '₹250–₹3,200',
    phone: '+919812340022',
    whatsapp: '+919812340022',
    availability: '10:30 AM – 8 PM',
    status: 'pending',
    student_note: 'Submitted by Mohit Rawat · Includes 90-day part warranty.',
    created_at: '2026-11-26T11:45:00.000Z',
  },
];

export const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'DGU Product & Design Demo Day',
    category: 'Clubs & Tech',
    dateLabel: 'Nov 29, 2026',
    timeLabel: '2:00 PM – 5:30 PM',
    venue: 'Innovation Atrium, Block C',
    organizer: 'DGU Builder Collective',
    description:
      'Twenty student teams present live hardware prototypes, web tools, and campus utilities to faculty mentors and visiting alumni founders.',
    attendees: 142,
    capacity: 180,
    rsvped: true,
    featured: true,
  },
  {
    id: 'evt-2',
    title: 'End-Semester Research & Thesis Formatting Clinic',
    category: 'Academic',
    dateLabel: 'Dec 01, 2026',
    timeLabel: '4:00 PM – 5:30 PM',
    venue: 'Central Library Seminar Room 2',
    organizer: 'Office of Academic Affairs',
    description:
      'Hands-on guidance on LaTeX templates, citation checks, and print-ready submission standards ahead of December evaluations.',
    attendees: 64,
    capacity: 90,
    rsvped: false,
  },
  {
    id: 'evt-3',
    title: 'Winter Hostel Council & Resident Open House',
    category: 'Hostel Life',
    dateLabel: 'Dec 03, 2026',
    timeLabel: '6:30 PM – 7:45 PM',
    venue: 'Himalaya Hostel Commons',
    organizer: 'Hostel Welfare Committee',
    description:
      'Review winter mess menu updates, late-library shuttle timings, and verified Gate 2 delivery policies with hostel wardens.',
    attendees: 88,
    capacity: 120,
    rsvped: false,
  },
  {
    id: 'evt-4',
    title: 'Inter-Hostel Floodlight Badminton Finals',
    category: 'Sports',
    dateLabel: 'Dec 05, 2026',
    timeLabel: '7:00 PM – 9:30 PM',
    venue: 'DGU Indoor Sports Arena',
    organizer: 'Athletics & Recreation Board',
    description:
      'Singles and mixed doubles championship matches between Himalaya, Shivalik, and Nilgiri hostel squads.',
    attendees: 112,
    capacity: 200,
    rsvped: false,
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Extended Library & Campus Shuttle Hours for Exam Fortnight',
    summary:
      'Central Library stays open until 1:00 AM starting Dec 1 with hourly shuttle loops to Bidholi PG Lane.',
    details:
      'From December 1 through December 18, the Central Library Reading Hall will remain open until 1:00 AM daily. Dedicated campus electric shuttles will depart Gate 1 every 45 minutes between 9:30 PM and 1:15 AM covering Bidholi PG Lane, Hostel Road, and Doon Valley Road. Carry your DGU student ID card for late-night boarding.',
    category: 'Important',
    department: 'Campus Operations',
    publishedAt: '2 hours ago',
    pinned: true,
  },
  {
    id: 'ann-2',
    title: 'End-Semester Admit Cards & Hall Allocations Published',
    summary:
      'Verify your course codes and seating blocks before Friday 5:00 PM to request corrections.',
    details:
      'Digital admit cards for the Fall 2026 End-Semester Examinations are now available via the Academic Portal. Students noticing a timetable clash or elective mismatch should visit Academic Block A, Window 3 with their registration slip before Friday at 5:00 PM.',
    category: 'Academic',
    department: 'Controller of Examinations',
    publishedAt: 'Yesterday',
    pinned: true,
  },
  {
    id: 'ann-3',
    title: 'Verified Vendor Badge Renewal for Spring Semester',
    summary:
      'Local laundry, tiffin, and cab providers near Gate 2 can renew campus-verified listings online.',
    details:
      'All service providers listed on CampusConnect are reviewed each semester for transparent pricing, student feedback, and reliable timings. New local vendors can apply directly through the List a Service page for Student Council review.',
    category: 'Campus Update',
    department: 'CampusConnect Operations',
    publishedAt: '2 days ago',
  },
  {
    id: 'ann-4',
    title: 'Winter Hot Water & Heater Inspection Schedule — Blocks A–D',
    summary:
      'Routine maintenance inspections run 10:00 AM – 1:00 PM this Saturday across resident wings.',
    details:
      'Hostel maintenance engineers will inspect solar water heating lines and room electrical load safety across Blocks A through D this Saturday. Power in individual corridors may pause for 15 minutes during testing.',
    category: 'Hostel',
    department: 'Hostel Administration',
    publishedAt: '3 days ago',
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    action: 'Confirmed RSVP',
    target: 'DGU Product & Design Demo Day',
    timestamp: '18 mins ago',
    type: 'event',
  },
  {
    id: 'act-2',
    action: 'Saved to shortcuts',
    target: 'FreshFold Laundry',
    timestamp: '2 hours ago',
    type: 'bookmark',
  },
  {
    id: 'act-3',
    action: 'New submission queued',
    target: 'ByteCraft Laptop Clinic',
    timestamp: '5 hours ago',
    type: 'admin',
  },
  {
    id: 'act-4',
    action: 'Verified listing updated',
    target: 'Campus Copy Corner · Doon Valley Road',
    timestamp: 'Yesterday',
    type: 'service',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'Exam Fortnight Shuttle Schedule Live',
    body: 'Hourly late-night shuttles to Bidholi PG Lane start Dec 1.',
    timestamp: '2h ago',
    read: false,
    route: 'events',
  },
  {
    id: 'not-2',
    title: '2 Service Applications Awaiting Review',
    body: 'QuickPress Steam & Iron and ByteCraft Laptop Clinic are in the operations queue.',
    timestamp: '5h ago',
    read: false,
    route: 'admin',
  },
  {
    id: 'not-3',
    title: 'Reminder: DGU Product & Design Demo Day',
    body: 'Starts Nov 29 at 2:00 PM in Innovation Atrium, Block C.',
    timestamp: '1d ago',
    read: true,
    route: 'events',
  },
];

export const INITIAL_SAVED_IDS: string[] = ['demo-1', 'demo-2', 'demo-4'];
