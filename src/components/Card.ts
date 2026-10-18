import {Button, Div, P} from "atlas-web/dom";

export const Card = () => {
    return Div(
        {
            textContent: "Predictive maintenance application"
        },
        P(
            {
                className: "text-xl",
                textContent: "A study project"
            }
        ),
        Button(
            {
                className: "cursor-pointer border text-xl bg-light-background dark:bg-dark-background rounded-full pl-5 pr-5 mt-7 h-10 w-80",
                textContent: "Discover",
                onclick: () => {
                    window.location.href='https://git-castres.iut-tlse3.fr/ssl5349a/s5_sae'
                }
            }
        )
    )
}