import {Img, Label} from "atlas-web/dom";



export const Card = () => {
    return Label({},

        Img ({ className: "w-140 h-140 ml-20 mt-41 border-4 border-black dark:border-white", src: "./src/assets/pictures/Thomas.jpg"})
    )
}