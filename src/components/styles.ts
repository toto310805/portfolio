// Class names shared by several components
export const glassClass =
    'bg-gradient-to-br from-white/40 to-white/30 dark:from-white/15 dark:to-white/5 backdrop-blur-xl rounded-xl ' +
    'border-t border-l border-white/60 border-b border-r border-white/20 ' +
    'shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_2px_rgba(255,255,255,0.4)]';

const buttonBase =
    'inline-flex items-center justify-center gap-2 cursor-pointer border text-xl rounded-full px-5 h-10 w-full max-w-80 ' +
    'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'focus-visible:outline-light-accent dark:focus-visible:outline-dark-accent ';

// Main action: filled with the accent color
export const primaryButtonClass = buttonBase +
    'border-transparent bg-light-accent text-white hover:bg-light-accent/85 ' +
    'dark:bg-dark-accent dark:text-dark-background dark:hover:bg-dark-accent/85';

// Secondary action: outlined, takes the accent color on hover
export const secondaryButtonClass = buttonBase +
    'bg-light-background dark:bg-dark-background ' +
    'hover:text-light-accent dark:hover:text-dark-accent';
