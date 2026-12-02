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
      'We successfully delivered a complete Healthcare System web portal and companion mobile applications for both iOS and Android, helping providers manage patients, appointments, and clinical operations from one connected platform.',
    challenge:
      'The client needed a secure, modern healthcare platform that could replace fragmented paper and spreadsheet workflows. Doctors, reception staff, and patients required different experiences, while administrators needed reliable reporting and role-based access across devices.',
    solution:
      'Octazen designed and built a responsive web portal for clinic operations along with native-quality iOS and Android apps. The solution covers patient onboarding, appointment scheduling, digital records access, notifications, and operational dashboards—delivered with a clean UX and production-ready architecture.',
    outcome:
      'The platform is live as a web portal and mobile applications on both iOS and Android. Care teams can manage day-to-day operations more efficiently, patients get a smoother digital journey, and leadership has clearer visibility into appointment flow and service performance.',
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
      'We successfully delivered a Courier System web portal and mobile applications for iOS and Android, enabling shipment creation, live tracking, rider coordination, and customer updates across the full delivery lifecycle.',
    challenge:
      'The logistics team struggled with manual dispatching, limited shipment visibility, and delayed customer communication. They needed a unified system for operations staff, delivery partners, and customers that worked reliably on desktop and mobile.',
    solution:
      'Octazen built a courier web portal for operations and customer service, plus iOS and Android apps for field riders and customers. The system supports order intake, assignment, status tracking, route-oriented workflows, proof of delivery, and real-time updates through a scalable backend.',
    outcome:
      'The Courier System is successfully live as a web portal with iOS and Android applications. Dispatch is faster, shipment status is more transparent, and customers receive timely delivery updates—improving operational control and service confidence.',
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
