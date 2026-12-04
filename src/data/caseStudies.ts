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
      'We delivered a Healthcare System web portal with iOS and Android apps-helping providers manage patients, appointments, and clinical operations from one connected platform.',
    challenge:
      'The client needed a secure platform to replace fragmented paper workflows, with distinct experiences for doctors, staff, and patients, plus role-based access and reporting.',
    solution:
      'Octazen built a responsive clinic web portal and iOS/Android apps covering onboarding, scheduling, records, notifications, and dashboards-with clean UX and production-ready architecture.',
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
    title: 'Courier ERP System',
    subtitle: 'Courier booking, tracking & billing management suite',
    category: 'Logistics · Web Portal + PWA',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=700&fit=crop',
    summary:
      'We delivered a Courier ERP web portal for Mahadev Enterprises that enables courier businesses to manage bookings, shipment status updates, reports, and billing from one centralized platform with role-based access.',
    challenge:
      'Register-based booking entry, repeated data typing, and the lack of clear parcel status history made it difficult for the team to manage bookings, track shipments, and maintain daily operational reports efficiently.',
    solution:
      'Octazen built a courier ERP web portal covering account and cash bookings, master records for parties, courier companies, and pincodes, shipment status updates with timeline history, and role-based access. The platform also includes tracking link generation, SMS notifications, and Super Admin billing management.',
    outcome:
      'Live as a web portal. Booking entry is faster, every shipment status change is recorded, and daily reports and invoices are managed in one place, giving the team better operational control and cleaner records.',
    platforms: ['Web Portal', 'PWA'],
    highlights: [
      'Account and cash booking management',
      'Master data management for parties, courier companies, and pincodes',
      'Courier status updates with timeline history',
      'Tracking links and SMS notifications',
      'Daily reports, CSV export, and printable receipts',
      'Role-based access with Super Admin billing',
    ],
  },
];
