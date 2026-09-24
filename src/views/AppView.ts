import {Button, Div, H1, H2, I, Span} from 'atlas-web/dom';


export const AppView = () =>
{
  
  return Div({ className: 'transition-colors duration-200 h-screen text-center bg-slate-200 text-black dark:bg-gray-800 dark:text-white' },
      H1({
          textContent: 'My Portfolio',
          className: 'md:text-7xl text-5xl'
      }),
      H2({
          textContent: 'A few projects I have done as a student in Computer Science',
          className: 'md:text-5xl text-3xl dark:text-white'
      }),
      Div({

          },
        Button({
            className: 'cursor-pointer text-5xl text-zinc-300 dark:text-red-600 absolute bottom-10 left-10 p-3',
            onclick: () => {
                document.documentElement.classList.toggle('dark');
                }
        },
            I({
                className: "fa-solid fa-toggle-off"
            }),

            Span( {
                textContent: 'Toggle',
            })
        )
      )
  )
}
