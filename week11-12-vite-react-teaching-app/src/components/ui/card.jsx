// Import the class-name helper.
import { cn } from "../../lib/utils";

// Card is the outer bordered container.
export function Card({ className, ...props }) {
  return <section className={cn("rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm", className)} {...props} />;
}

// CardHeader groups a title and description.
export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}

// CardTitle provides consistent heading styles.
export function CardTitle({ className, ...props }) {
  return <h2 className={cn("text-xl font-semibold leading-none tracking-tight", className)} {...props} />;
}

// CardDescription displays secondary information.
export function CardDescription({ className, ...props }) {
  return <p className={cn("text-sm text-slate-500", className)} {...props} />;
}

// CardContent contains the main card content.
export function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

// CardFooter groups actions at the bottom of a card.
export function CardFooter({ className, ...props }) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}