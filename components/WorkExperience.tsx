import React from 'react';
import HyperText from './ui/hyper-text';

interface WorkExperienceItem {
  startDate: string;
  endDate?: string;
  companyName: string;
  companyLogo?: string;
  jobTitle: string;
  location: string;
  occupation: string;
  description: Array<{
    main: string;
    sub?: string[];
  }>;
  companyLink?: string;
}

const workExperienceData: WorkExperienceItem[] = [
  {
    startDate: 'August 2025',
    endDate: 'Present',
    companyName: 'Bahi Khata',
    jobTitle: 'Full-Stack Engineer (SDE III)',
    location: 'Kanpur, UP',
    occupation: 'Full-time',
    companyLink: 'https://bahikhata.org',
    description: [
      {
        main: 'Backend: lending infrastructure',
        sub: [
          'Built the LOS and LMS on multiple NBFC partner APIs to disburse MSME and unsecured loans, from KYC and e-sign to automated payouts',
          'Rewrote UPI AutoPay and E-NACH collections with a queued retry engine for EMIs on due dates',
          'Designed a risk-analysis system pulling from CRIF, Experian and CIBIL to power underwriting',
          'Digital loan agreements with Leegality e-sign and e-stamping, plus foreclosure and loan rescheduling',
          'Bank statement analysis, Account Aggregator and invoice OCR to cut manual verification',
        ],
      },
      {
        main: 'Frontend: orchestration and dashboards',
        sub: [
          'Architected a micro-frontend layer with single sign-on that composes independent products into one unified app on web and mobile',
          'White-label branding so each partner gets its own branded lending portal',
          'Built the IFA Dashboard from scratch for investor onboarding, investment execution and AUM tracking',
          'Dealer-network, lender/NBFC and EMI dashboards, plus a credit-management flow for in-app spend',
        ],
      },
      {
        main: 'Mobile: offline-first React Native app',
        sub: [
          'Migrated SQLite to RealmDB with real-time sync for an offline-first experience',
          'Brought web-only features to mobile and redesigned the UI/UX with a modernized visual system',
        ],
      },
    ],
  },
  {
    startDate: 'January 2022',
    endDate: 'August 2025',
    companyName: 'AIensured',
    jobTitle: 'Frontend Engineer',
    location: 'Noida, UP',
    occupation: 'Full-time',
    companyLink: 'https://prod.aiensured.com',
    description: [
      {
        main: 'Frontend: SaaS platform for AI/ML model testing, built from scratch',
        sub: [
          'Authentication, model/dataset uploads and a WebSocket dashboard for real-time monitoring',
          'Interactive data visualizations, role-based access control and multi-theme profiles',
        ],
      },
      {
        main: 'Backend: testing infrastructure on AWS',
        sub: [
          'Parse Server with S3 and auto-scaled EC2 via custom AMIs; Node.js service orchestrating Python test pipelines',
          'Razorpay wallet and credit system that auto-deducts usage based on EC2 runtime',
        ],
      },
      {
        main: 'Scaling & infrastructure: running compute-heavy AI/ML workloads in production',
        sub: [
          'Scaled and maintained compute-heavy EC2 fleets that spin up on demand per test run and terminate when done, keeping cloud costs in check',
          'Ran production servers on AWS and Azure: monitoring, patching, capacity planning and incident fixes for long-running ML jobs',
          'Migrated large datasets, model artifacts and historical test reports across storage and databases without disrupting live users',
          'Built CI/CD pipelines and hardened deployments so releases shipped without downtime',
        ],
      },
    ],
  },
  {
    startDate: 'January 2025',
    endDate: 'April 2025',
    companyName: 'Octacomm',
    jobTitle: 'Full-Stack Developer',
    location: 'Hyderabad, TS',
    occupation: 'Freelance',
    description: [
      {
        main: 'Transcription feature and dashboard for BigBlueButton (BBB)',
        sub: [
          '100+ languages and 98% speaker-level accuracy, with a real-time dashboard',
          'Safari video background filters using a custom in-browser ML model',
        ],
      },
    ],
  },
  {
    startDate: 'January 2023',
    endDate: 'September 2024',
    companyName: 'Ninja Monk Labs',
    jobTitle: 'React Native Developer',
    location: 'Najibabad, UK',
    occupation: 'Freelance',
    description: [
      {
        main: 'Mobile: React Native production app',
        sub: [
          'Fixed memory and rendering bottlenecks, restructured state management and led a database migration',
          'Set up Jenkins CI/CD and managed the AWS infrastructure',
        ],
      },
    ],
  },
  {
    startDate: 'January 2020',
    endDate: 'Present',
    companyName: 'CyberKrypts',
    jobTitle: 'Co-Founder',
    location: 'Vellore, TN',
    occupation: 'Co-Founder',
    companyLink: 'https://cyberkrypts.dev',
    description: [
      {
        main: 'LiveHint.ai: AI job-seeker toolkit',
        sub: [
          'Desktop interview companion for macOS and Windows, plus a Lazy Apply extension for LinkedIn, Naukri and Indeed',
        ],
      },
      {
        main: 'WatchWithMe (watchwithme.in): synchronized watch-party platform',
        sub: ['Grew to 7,000+ users globally, including paying subscribers'],
      },
      {
        main: 'Other products',
        sub: ['LeadScope, Budget Buddy and CyberKrypts.dev'],
      },
    ],
  },
];

const WorkExperience: React.FC = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Work Experience',
    itemListElement: workExperienceData.map((item, index) => ({
      '@type': 'Organization',
      position: index + 1,
      name: item.companyName,
      jobTitle: item.jobTitle,
      startDate: item.startDate,
      endDate: item.endDate || 'Present',
      location: item.location,
    })),
  };

  return (
    <div className="flex flex-col gap-4 w-full -z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HyperText className="text-3xl font-bold uppercase" text="Professional Work Experience" />

      <ol className="relative border-s border-gray-200 dark:border-gray-700">
        {workExperienceData.map((item, index) => (
          <li
            key={index}
            className={`mb-10 ms-4 ${index === workExperienceData.length - 1 ? 'mb-0' : ''}`}
            itemScope
            itemType="https://schema.org/WorkExperience"
          >
            <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
            <time
              className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500"
              itemProp="datePublished"
            >
              {item.startDate} - {item.endDate || 'Present'}
            </time>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white" itemProp="jobTitle">
              <span
                itemProp="hiringOrganization"
                itemScope
                itemType="https://schema.org/Organization"
              >
                <span itemProp="name">
                  {item.jobTitle} at {item.companyName}
                </span>
              </span>
            </h3>
            <div className="flex gap-2 mb-2">
              <span className="text-sm text-gray-500 dark:text-gray-400" itemProp="jobLocation">
                {item.location}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">• {item.occupation}</span>
            </div>
            <div
              className="mb-4 text-base font-normal text-gray-700 dark:text-gray-400"
              itemProp="description"
            >
              <ul className="list-disc list-inside ">
                {item.description.map((desc, index) => (
                  <li key={index} className="my-2">
                    <span className="font-semibold">{desc.main}</span>
                    {desc.sub && (
                      <ul className="list-circle list-inside ml-6 mt-1 text-gray-500 dark:text-gray-400">
                        {desc.sub.map((subDesc, subIndex) => (
                          <li key={subIndex} className="text-sm">
                            - {subDesc}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {item.companyLink && (
              <a
                href={item.companyLink}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-blue-700 focus:ring-4 focus:outline-none focus:ring-gray-100 focus:text-blue-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              >
                Learn more{' '}
                <svg
                  className="w-3 h-3 ms-2 rtl:rotate-180"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 5h12m0 0L9 1m4 4L9 9"
                  />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default WorkExperience;
