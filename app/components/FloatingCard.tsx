interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  intensity?: 'low' | 'medium' | 'high';
}

export default function FloatingCard({ children, className = '' }: FloatingCardProps) {
  return <div className={className}>{children}</div>;
}
