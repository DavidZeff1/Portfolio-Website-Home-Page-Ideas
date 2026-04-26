export interface ClinicianDashboardData {
  title: string;
  category: string;
  year: string;
  role: string;
  platforms: string;
  overview: string;
  problem: string;
  goals: string[];
  clinicianSolutions: string[];
  patientSolutions: string[];
  outcome: string;
}

export const clinicianDashboardData: ClinicianDashboardData = {
  title: 'Clinician-Guided Ultrasound Dashboard',
  category: 'UX Research',
  year: '2024',
  role: 'UX/UI Designer',
  platforms: 'Web dashboard (clinician) and mobile app (patient)',
  overview:
    'This project focused on creating a clinician dashboard for reviewing ultrasound scans and managing live remote ultrasound sessions. The system includes a structured waiting room and queue, enabling clinicians to see which patients are in line, preparing, or ready to begin. A complementary patient mobile experience supports queue visibility, scan preparation, and live session participation.',
  problem:
    'The existing dashboard was cluttered and difficult to understand. Key actions such as "Create Key" and access to the waiting room were hidden, icons were unclear, and patient status in the queue was confusing. Too much information appeared at once, increasing cognitive load during live sessions.',
  goals: [
    'Simplify the interface and reduce visual overload',
    'Make primary actions easy to find',
    'Clearly communicate patient status and queue flow',
    'Support fast, focused clinical workflows',
    'Use a limited color palette to highlight important information',
  ],
  clinicianSolutions: [
    'Clean, hierarchy-driven layout with reduced clutter',
    'Waiting room integrated directly into the main dashboard',
    'Clear distinction between patients "In Line" and "In Waiting Room"',
    'Primary actions surfaced and easy to access',
    'Pre-session preview screen with active camera and patient details before joining a call',
  ],
  patientSolutions: [
    "Queue screen showing the patient's exact position in line",
    'Clear instructions on how to prepare for the session while waiting',
    'Push notifications when the patient needs to prepare and how long remains until the session',
    'Pre-session preview screen with connection status to the ultrasound device',
    'Clear visual indicator showing whether the device is connected or not',
    '"Join Session" action enabled only when the device is connected',
    'Live session screen for the ultrasound call with the clinician',
  ],
  outcome:
    'The redesign reduced confusion, improved session readiness, and created a smoother, more reliable experience for both clinicians and patients. Clinicians can manage sessions more efficiently, while patients feel guided and confident throughout the process.',
};
