export interface ResumeVariant {
  id: string;
  title: string;
  description: string;
  primary: boolean;
  approved: boolean;
  publicUrl: string | null;
}
// The approved BS/MS original is the single public resume.
export const resumeVariants: ResumeVariant[] = [
  {
    id: 'bsms',
    title: 'My resume',
    description: 'Software engineering, applied AI, and Georgia Tech BS/MS Computer Science.',
    primary: true,
    approved: true,
    publicUrl: '/resumes/Vraj_Kothari_BSMS_Resume.pdf',
  },
];
