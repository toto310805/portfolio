import {Li, Ul} from "atlas-web/dom";

export const Tags = (tags: string[]) => {
    return Ul({ className: 'flex flex-wrap justify-center gap-2' },
        ...tags.map(tag => Li({
            className: 'text-sm rounded-full px-3 py-1 bg-light-bottomBar dark:bg-dark-bottomBar',
            textContent: tag
        }))
    )
}
