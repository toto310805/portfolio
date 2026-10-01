import {Div, P} from "atlas-web/dom";



export const BottomBanner = () => {
    return Div({
        className: 'bg-light-bottomBar border-t border-gray-600 dark:bg-dark-background dark:border-t dark:border-black fixed bottom-0 h-30 w-617',
        },

        P({
            className: 'text-xl',
            textContent: 'Thomas SCHMITT'
        })
    )
}