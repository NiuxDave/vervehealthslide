
// Import React to provide namespace for ReactNode
import React from 'react';

export interface SlideProps {
  isActive: boolean;
}

export interface Metric {
  label: string;
  value: string;
  icon: React.ReactNode;
}