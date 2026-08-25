"use client";

import React from "react";
import * as LucideIcons from "lucide-react";

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = "w-5 h-5", size }) => {
  // @ts-expect-error dynamic lookup from Lucide icons
  const IconComponent = LucideIcons[name] || LucideIcons.HelpCircle;

  return <IconComponent className={className} size={size} />;
};
