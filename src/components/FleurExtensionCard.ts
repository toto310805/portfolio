import {Button, Div} from "atlas-web/dom";

export const FleurExtensionCard = () => {
    return Div({},
        Button(
            {
                className: "cursor-pointer border text-xl bg-light-background dark:bg-dark-background rounded-full pl-5 pr-5 mt-10 h-10 w-80",
                textContent: "Discover",
                onclick: () => {
                    window.location.href = "https://github.com/toto310805/fleurExtension"
                }
            }
        )
    )
}