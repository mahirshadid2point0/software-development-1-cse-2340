// Import the class-name helper.
import { cn } from "../../lib/utils";

// Table wraps a native table in a horizontally scrollable container.
export function Table({ className, ...props }) {
  return <div className="w-full overflow-auto"><table className={cn("w-full caption-bottom text-sm", className)} {...props} /></div>;
}

// TableHeader contains the table's column headings.
export function TableHeader({ className, ...props }) {
  return <thead className={cn("[&_tr]:border-b", className)} {...props} />;
}

// TableBody contains the data rows.
export function TableBody({ className, ...props }) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

// TableRow represents one row of data.
export function TableRow({ className, ...props }) {
  return <tr className={cn("border-b border-slate-100 transition-colors hover:bg-slate-50", className)} {...props} />;
}

// TableHead represents a column heading.
export function TableHead({ className, ...props }) {
  return <th className={cn("h-12 px-4 text-left align-middle text-xs font-semibold uppercase tracking-wide text-slate-500", className)} {...props} />;
}

// TableCell represents one cell in a data row.
export function TableCell({ className, ...props }) {
  return <td className={cn("p-4 align-middle", className)} {...props} />;
}