
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatExperience(years: number | null | undefined): string {
  if (!years || years === 0) return "Entry Level";
  if (years === 1) return "1 year";
  return `${years} years`;
}

export function formatSalary(salary: number | null | undefined): string {
  if (!salary || salary === 0) return "Not specified";
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(salary);
}
