import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffInMilliseconds = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    return "Today";
  } else if (diffInDays === 1) {
    return "Yesterday";
  } else if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  } else if (diffInDays < 30) {
    const weeks = Math.floor(diffInDays / 7);
    return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  } else {
    const months = Math.floor(diffInDays / 30);
    return `${months} month${months > 1 ? "s" : ""} ago`;
  }
}

export function formatSalary(salary: string): string {
  // Format salary strings to be more readable
  if (!salary) return "Not specified";

  // Handle ranges like "50000-70000"
  if (salary.includes("-")) {
    const [min, max] = salary.split("-");
    return `$${parseInt(min).toLocaleString()} - $${parseInt(
      max
    ).toLocaleString()}`;
  }

  // Handle single numbers
  if (!isNaN(parseInt(salary))) {
    return `$${parseInt(salary).toLocaleString()}`;
  }

  return salary;
}
