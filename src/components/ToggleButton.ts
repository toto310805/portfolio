import {Div, Input, Label, I} from "atlas-web/dom";

const isDark = () => document.documentElement.classList.contains('dark');

export const ToggleButton = () => {
    return Label({ className: 'relative inline-flex w-11 h-6 cursor-pointer' },

        Input({
            type: 'checkbox',
            className: 'sr-only peer',
            ariaLabel: 'Dark mode',
            checked: isDark(),
            onchange: (event: Event) => {
                const dark = (event.target as HTMLInputElement).checked;
                document.documentElement.classList.toggle('dark', dark);
                // Read back by the script in index.html
                localStorage.setItem('theme', dark ? 'dark' : 'light');
            }
        }),

        // Track
        Div({
            className: `absolute inset-0 bg-gray-200 rounded-full transition-colors duration-300
               peer-checked:bg-dark-accent peer-focus-visible:ring-2 peer-focus-visible:ring-light-accent dark:peer-focus-visible:ring-dark-accent peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-dark-background`
        }),

        I({ className: 'absolute left-1 top-1 text-base/4 fa-solid fa-moon text-dark-background', ariaHidden: 'true' }),
        I({ className: 'absolute right-1 top-1 text-base/4 fa-solid fa-sun text-black dark:invisible', ariaHidden: 'true' }),

        // Thumb
        Div({
            className: `absolute top-0.5 left-0.5 w-5 h-5 bg-white border border-gray-300 rounded-full
               transition-transform duration-300 peer-checked:translate-x-full`
        })
    )
}
