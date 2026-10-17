import {Div, P} from "atlas-web/dom";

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
        )
    )
}