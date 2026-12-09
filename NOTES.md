# Notes

Library: shadcn/ui on Base UI (Nova preset). Installed dialog and tabs.

## What shadcn handled that I missed

1. Dialog description: shadcn links a description with aria-describedby. Mine only has a title.
2. Close button: shadcn's X icon is aria-hidden with sr-only "Close" text, so screen readers get a name. Mine is a plain text button.
3. Trigger: shadcn's button has aria-haspopup="dialog", aria-expanded and aria-controls. Mine has none of them.
4. Page behind the dialog: shadcn sets aria-hidden="true" on #root while the dialog is open. Mine only traps Tab, so screen readers can still reach the page behind.
5. Animation: shadcn animates open and close. Mine just appears, and I did not handle prefers-reduced-motion.
6. Tabs orientation: shadcn's Tabs has an orientation prop (horizontal or vertical). Mine is horizontal only.

## Where the logic lives

shadcn's generated files are mostly styling wrappers around Base UI. The focus trap, Escape handling and keyboard navigation are inside the library, not in the generated files.

Base UI puts invisible focus guard elements at the edges of the dialog to wrap Tab. I did it with a keydown handler that finds the first and last focusable elements.

## Differences that are not gaps
- shadcn only renders the active tab panel. Mine renders all panels and hides the inactive ones with hidden. Both are valid.

## Choices I made

- Tabs select automatically when focused (arrow keys change the selected tab).
- Tabs use roving tabindex, with Home and End support and wrap-around.
- Modal uses a portal, scroll lock, a focus trap, Escape to close, and returns focus to the opener on close.