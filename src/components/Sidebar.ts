import {A, Aside, H2, H3, I, Img, P} from "atlas-web/dom";
import portrait from "../assets/pictures/thomas-portrait.jpg";
import {secondaryButtonClass, glassClass} from "./styles.ts";
import {Tags} from "./Tags.ts";

export const Sidebar = () => {
    return Aside({ className: `${glassClass} flex flex-col items-center gap-5 p-6 w-full lg:w-80 shrink-0` },
        Img({
            className: 'size-48 rounded-full object-cover object-[50%_30%] border border-white/60',
            src: portrait,
            alt: 'Portrait of Thomas Schmitt',
            width: 192,
            height: 192
        }),
        H2({ className: 'text-3xl', textContent: 'Thomas SCHMITT' }),
        P({ className: 'text-lg', textContent: '3rd year student in Computer Science' }),
        H3({ className: 'text-xl', textContent: 'This site is built with' }),
        Tags(['TypeScript', 'Atlas-Web', 'Tailwind CSS']),
        A({
            className: secondaryButtonClass,
            href: 'https://github.com/toto310805',
            target: '_blank',
            rel: 'noopener noreferrer',
            ariaLabel: 'My GitHub profile (opens in a new tab)'
        },
            I({ className: 'fa-brands fa-github', ariaHidden: 'true' }),
            'GitHub'
        )
    )
}
