export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  platforms: string[];
  highlights: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'healthcare-system',
    title: 'Healthcare System',
    subtitle: 'Digital care platform for clinics & hospitals',
    category: 'Healthcare · Web Portal + Mobile',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=700&fit=crop',
    summary:
      'We delivered a Healthcare System web portal with iOS and Android apps—helping providers manage patients, appointments, and clinical operations from one connected platform.',
    challenge:
      'The client needed a secure platform to replace fragmented paper workflows, with distinct experiences for doctors, staff, and patients, plus role-based access and reporting.',
    solution:
      'Octazen built a responsive clinic web portal and iOS/Android apps covering onboarding, scheduling, records, notifications, and dashboards—with clean UX and production-ready architecture.',
    outcome:
      'Live as a web portal and mobile apps on iOS and Android. Care teams work more efficiently, patients get a smoother journey, and leadership has clearer service visibility.',
    platforms: ['Web Portal', 'iOS App', 'Android App'],
    highlights: [
      'Patient registration & profile management',
      'Appointment booking and reminders',
      'Secure role-based access for staff and doctors',
      'Operational dashboards and service insights',
      'Push notifications for visits and updates',
      'Responsive web portal + iOS & Android apps',
    ],
  },
  {
    id: 'courier-system',
    title: 'Courier System',
    subtitle: 'End-to-end logistics & delivery operations suite',
    category: 'Logistics · Web Portal + Mobile',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=700&fit=crop',
    summary:
      'We delivered a Courier System web portal with iOS and Android apps—enabling shipment creation, live tracking, rider coordination, and customer updates across the delivery lifecycle.',
    challenge:
      'Manual dispatching, limited shipment visibility, and delayed customer updates left the logistics team needing one reliable system for operations, riders, and customers.',
    solution:
      'Octazen built a courier web portal plus iOS/Android apps for riders and customers—covering intake, assignment, tracking, proof of delivery, and real-time updates.',
    outcome:
      'Live as a web portal with iOS and Android apps. Dispatch is faster, status is clearer, and customers get timely updates—improving control and service confidence.',
    platforms: ['Web Portal', 'iOS App', 'Android App'],
    highlights: [
      'Shipment creation and status management',
      'Rider assignment and field workflows',
      'Live tracking and delivery updates',
      'Proof of delivery capture',
      'Customer notifications and order history',
      'Web portal + iOS & Android applications',
    ],
  },
];
