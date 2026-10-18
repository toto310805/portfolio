import {Div, P} from "atlas-web/dom";



export const BottomBanner = () => {
    return Div({
        className: 'bg-light-bottomBar border-t border-gray-600 dark:bg-dark-bottomBar dark:border-black fixed bottom-0 h-30 w-full left-0',
        },

        P({
            className: 'text-xl text-center',
            textContent: 'Thomas SCHMITT'
        })
    )
}