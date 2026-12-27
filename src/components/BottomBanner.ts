import {Footer, P} from "atlas-web/dom";

export const BottomBanner = () => {
    return Footer({
        className: 'bg-light-bottomBar border-t border-[#A8957F] dark:bg-dark-bottomBar dark:border-black w-full py-6',
        },

        P({
            className: 'text-xl text-center',
            textContent: `© ${new Date().getFullYear()} Thomas SCHMITT`
        })
    )
}
