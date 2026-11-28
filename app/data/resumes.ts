export interface ResumeVariant {
  id: string;
  title: string;
  description: string;
  primary: boolean;
  approved: boolean;
  publicUrl: string | null;
}
// Owner explicitly approved both unchanged originals for public distribution.
export const resumeVariants: ResumeVariant[] = [
  {
    id: 'bsms',
    title: 'BS/MS resume',
    description: 'Primary resume · Georgia Tech BS/MS Computer Science.',
    primary: true,
    approved: true,
    publicUrl: '/resumes/Vraj_Kothari_BSMS_Resume.pdf',
  },
  {
    id: 'new-grad',
    title: 'New-grad resume',
    description: 'Alternative resume · Software engineering opportunities.',
    primary: false,
    approved: true,
    publicUrl: '/resumes/Vraj_Kothari_New_Grad_Resume.pdf',
  },
];
