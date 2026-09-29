import {Img, Label} from "atlas-web/dom";



export const Card = () => {
    return Label({},

        Img ({ className: "w-3xs h-75", src: "./src/assets/pictures/Thomas.jpg"})
    )
}