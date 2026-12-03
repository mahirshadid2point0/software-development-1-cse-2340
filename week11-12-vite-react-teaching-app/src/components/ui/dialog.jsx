// Import accessible dialog primitives from Radix UI.
import * as DialogPrimitive from "@radix-ui/react-dialog";
// Import the close icon.
import { X } from "lucide-react";
// Import the class-name helper.
import { cn } from "../../lib/utils";

// Dialog controls the open/closed state of the modal.
export const Dialog = DialogPrimitive.Root;
// DialogTrigger is an optional trigger element.
export const DialogTrigger = DialogPrimitive.Trigger;
// DialogPortal renders the dialog above the rest of the page.
export const DialogPortal = DialogPrimitive.Portal;
// DialogClose closes the modal.
export const DialogClose = DialogPrimitive.Close;

// DialogOverlay darkens the background behind the modal.
export function DialogOverlay({ className, ...props }) {
  return <DialogPrimitive.Overlay className={cn("fixed inset-0 z-50 bg-black/50", className)} {...props} />;
}

// DialogContent is the visible modal panel.
export function DialogContent({ className, children, ...props }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn("fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xl", className)}
        {...props}
      >
        {children}
        {/* Radix DialogClose makes this icon button accessible to assistive technology. */}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm text-slate-500 hover:text-slate-900">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

// DialogHeader groups the dialog heading and description.
export function DialogHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 text-left", className)} {...props} />;
}

// DialogTitle provides an accessible title.
export const DialogTitle = DialogPrimitive.Title;
// DialogDescription provides an accessible description.
export const DialogDescription = DialogPrimitive.Description;
// DialogFooter groups the dialog's action buttons.
export function DialogFooter({ className, ...props }) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}