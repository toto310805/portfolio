import { uState, getRefs } from 'atlas-web';
import { Div, H1, Button, Span } from 'atlas-web/dom';


export const AppView = () =>
{
  const state = uState({ count: 0 });
  const { count } = getRefs(state);
  
  return Div({ className: 'container' },
    H1({ textContent: '🌍 portfolio' }),
    Div({ className: 'card' },
      Span({ textContent: () => `Count: ${count()}` }),
      Button({ textContent: 'Increment', onClick: () => state.count++ })
    )
  )
}