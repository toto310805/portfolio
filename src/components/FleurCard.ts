import {Div, H1, createStyleMap} from "atlas-web/dom";

export const FleurCard = () => {

    const styleMap = createStyleMap({
        'div': { padding: '20px', borderRadius: '8px' },
        'h1': { color: '#456532'},
    });

    return Div({className : styleMap},
        H1({textContent: "Card"}),
    )
}