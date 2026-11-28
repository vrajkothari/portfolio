interface TextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  hoverEffect?: 'glow' | 'scale' | 'rotate' | 'bounce';
  onComplete?: () => void;
}
export default function InteractiveText({ text, className }: TextProps) {
  return <span className={className}>{text}</span>;
}
export function TypewriterText({ text, className }: TextProps) {
  return <span className={className}>{text}</span>;
}
export function MagneticButton({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
}) {
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}
