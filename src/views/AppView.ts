import {Div, H1, H2} from 'atlas-web/dom';
import {ToggleButton} from "../components/ToggleButton.ts";
import {BottomBanner} from "../components/BottomBanner.ts"



export const AppView = () =>
{

  return Div({ className: 'transition-colors duration-200 h-screen text-center bg-light-background text-black dark:bg-dark-background dark:text-white' },
      H1({
          textContent: 'My Portfolio',
          className: 'md:text-7xl text-5xl'
      }),
      H2({
          textContent: 'A few projects I have done as a student in Computer Science',
          className: 'md:text-5xl text-3xl dark:text-white'
      }),
      Div({},
          ToggleButton(),
          BottomBanner()
      ),
  );
}
