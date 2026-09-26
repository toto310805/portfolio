import {Div, Input, Label, I} from "atlas-web/dom";

export const ToggleButton = () => {
    return Label({
                className : "inline-flex right-[775px] bottom-[50px] cursor-pointer"
            },

            I({className: `relative fa-solid fa-sun text-w-5 h-5 dark:text-white left-[55px] top-[4px]`, ariaHidden: 'true'}),

            Input({
                type : "checkbox", className : "sr-only peer",
                onclick: () => {
                    document.documentElement.classList.toggle("dark");
                }
            }),

            I({className: `relative fa-solid fa-moon text-w-5 h-5 dark:text-white left-[16px] top-[4px]`, ariaHidden: 'true'}),

            Div({
                className : `w-11 h-6 bg-gray-200 rounded-full transition-colors duration-300 
                   peer-checked:bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300`
            }),

            Div({
                className : `relative top-0.5 right-[41px] w-5 h-5 bg-white border border-gray-300 rounded-full transition-transform duration-300 
                   peer-checked:translate-x-full`
            })
    )
}