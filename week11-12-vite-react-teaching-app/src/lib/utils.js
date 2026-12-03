// Import clsx to combine normal and conditional class names.
import { clsx } from "clsx";
// Import twMerge to resolve conflicting Tailwind utility classes.
import { twMerge } from "tailwind-merge";

// cn is the helper commonly used by shadcn/ui components.
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}