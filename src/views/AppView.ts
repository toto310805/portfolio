import {Div, H1, H2} from 'atlas-web/dom';
import {ToggleButton} from "../components/ToggleButton.ts";
import {BottomBanner} from "../components/BottomBanner.ts"
import {MaintenanceCard} from "../components/MaintenanceCard.ts";
import {FleurExtensionCard} from "../components/FleurExtensionCard.ts";



export const AppView = () =>
{
    const cardClass =
        'text-4xl bg-gradient-to-br from-white/40 to-white/30 backdrop-blur-xl rounded-xl ' +
        'border-t border-l border-white/60 border-b border-r border-white/20 ' +
        'shadow-[0_8px_32px_0_rgba(31,38,135,0.07),inset_0_1px_2px_rgba(255,255,255,0.4)] w-110 h-50';

    return Div({ className: 'transition-colors duration-200 h-screen text-center bg-light-background text-black dark:bg-dark-background dark:text-white' },
        H1({ textContent: 'My Portfolio', className: 'md:text-7xl text-5xl' }),
        H2({
            textContent: 'A few projects I have done as a student in Computer Science',
            className: 'md:text-5xl text-3xl dark:text-white'
        }),
        Div({},
            ToggleButton(),
            BottomBanner()
        ),

        // Conteneur qui place le bloc rouge et les cartes côte à côte
        Div({ className: 'flex items-start gap-10 ml-5' },

            // Bloc rouge (shrink-0 pour qu'il ne se fasse pas écraser)
            Div({ className: `bg-light-background h-290 w-100 shrink-0 rounded-4xl border ${cardClass}` }),

            // Les deux cartes, en haut
            Div({ className: 'flex items-start gap-10' },
                Div({ textContent: 'Predictive maintenance application', className: cardClass },
                    MaintenanceCard(),
                ),
                Div({ textContent: 'Fleur Extension for VsCode', className: cardClass },
                    FleurExtensionCard(),
                )
            )
        )
    );
}