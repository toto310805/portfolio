import {A, Article, H3, P} from "atlas-web/dom";
import type {Project} from "../data/projects.ts";
import {primaryButtonClass, glassClass} from "./styles.ts";
import {Tags} from "./Tags.ts";

export const ProjectCard = ({title, description, tags, url}: Project) => {
    return Article({ className: `${glassClass} flex flex-col items-center gap-5 p-6` },
        H3({ className: 'text-3xl md:text-4xl', textContent: title }),
        P({ className: 'text-lg', textContent: description }),
        Tags(tags),
        // mt-auto keeps the buttons aligned whatever the length of the text
        A({
            className: `${primaryButtonClass} mt-auto`,
            textContent: 'Discover',
            href: url,
            target: '_blank',
            rel: 'noopener noreferrer',
            ariaLabel: `Discover: ${title} (opens in a new tab)`
        })
    )
}
