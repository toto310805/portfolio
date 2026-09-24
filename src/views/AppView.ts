import { Div, H1, H2} from 'atlas-web/dom';
import {FleurCard} from "../components/FleurCard.ts";


export const AppView = () =>
{
  return Div({ className: 'container' },
      H1({textContent: "My portfolio"}),
      H2({textContent: "A few projects I have done during my free time as a Computer Science student"}),
      FleurCard(),
  )
}