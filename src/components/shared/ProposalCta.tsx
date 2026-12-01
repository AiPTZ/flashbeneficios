'use client';

import { ArrowRight } from 'lucide-react';

import { MagneticButton } from '../motion/MotionPrimitives';
import { useProposal } from './ProposalProvider';

interface ProposalCtaProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'dark';
  className?: string;
  seed?: { employees?: number; average?: number; solution?: string };
}

export function ProposalCta({
  label = 'Falar com especialista',
  variant = 'primary',
  className,
  seed,
}: ProposalCtaProps) {
  const { openProposal } = useProposal();

  return (
    <MagneticButton
      onClick={() => openProposal(seed)}
      variant={variant}
      className={className}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </MagneticButton>
  );
}
