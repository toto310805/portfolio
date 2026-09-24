import {Button, Div, H1, H2} from 'atlas-web/dom';


export const AppView = () =>
{
  
  return Div({ className: 'h-screen text-center bg-slate-200 text-black dark:bg-gray-800 text-white' },
      H1({ textContent: 'Portfolio', className: 'md:text-7xl text-5xl' }),
      H2({ textContent: 'A few projects I have done as a student in Computer Science', className: 'md:text-5xl text-3xl dark:text-white' }),
      Div({},
        Button({id: 'toggle_button', className: 'cursor-pointer text-5xl bg-red-700 absolute bottom-10 left-10', textContent: 'Toggle mode', onclick: () => {
        document.documentElement.classList.toggle('dark');
        }})
      )
  )
}
