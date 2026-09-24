import {Div, Input, Label} from "atlas-web/dom";

export const ToggleButton = () => {
    return Label({
                className : "relative inline-flex items-center cursor-pointer"
            },

            Input({
                type : "checkbox", className : "sr-only peer",
                onclick: () => {
                    document.documentElement.classList.toggle("dark");
                }
            }),

            Div({
                className : `w-11 h-6 bg-gray-200 rounded-full transition-colors duration-300 
                   peer-checked:bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300`
            }),

            Div({
                className : `absolute top-0.5 left-[2px] w-5 h-5 bg-white border border-gray-300 rounded-full transition-transform duration-300 
                   peer-checked:translate-x-full`
            })
    )
}