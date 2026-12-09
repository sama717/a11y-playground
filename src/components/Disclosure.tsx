import { useId, useState } from "react";
import type { ReactNode } from "react";

interface DisclosureProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ title, children, defaultOpen = false } : DisclosureProps) {
    const [open, setOpen] = useState(defaultOpen);
    const panelID = useId();

    return (
        <>
            <button
            type="button"
            aria-expanded={open}
            aria-controls={panelID}
            onClick={() => setOpen((o) => !o)}
            >
                {title}
            </button>
            <div id={panelID} hidden={!open}>
                {children}
            </div>
        </>
    )
}