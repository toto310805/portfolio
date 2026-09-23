import {Div, H1, H2} from 'atlas-web/dom';


export const AppView = () =>
{
  
  return Div({ className: 'container' },
      H1({ textContent: '🌍 portfolio', className: 'text-center' }),
      H2({ textContent: 'A few projects I have done as a student in Computer Science' }),
  )
}