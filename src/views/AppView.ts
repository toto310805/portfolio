import {Div, H1, H2, Header, Main, P, Section} from 'atlas-web/dom';
import {ToggleButton} from "../components/ToggleButton.ts";
import {BottomBanner} from "../components/BottomBanner.ts"
import {Sidebar} from "../components/Sidebar.ts";
import {ProjectCard} from "../components/ProjectCard.ts";
import {projects} from "../data/projects.ts";

export const AppView = () =>
{
    return Div({ className: 'transition-colors duration-200 min-h-screen flex flex-col text-center bg-light-background text-black dark:bg-dark-background dark:text-white' },
        Header({ className: 'flex flex-col items-center gap-4 px-5 py-8' },
            H1({ textContent: 'My Portfolio', className: 'md:text-7xl text-5xl' }),
            P({
                textContent: 'A few projects I have done as a student in Computer Science',
                className: 'md:text-3xl text-xl'
            }),
            ToggleButton()
        ),

        // Sidebar and projects: side by side on large screens, stacked below
        Main({ className: 'grow flex flex-col lg:flex-row items-start gap-10 w-full max-w-7xl mx-auto px-5 pb-10' },
            Sidebar(),
            Section({ className: 'w-full' },
                H2({ textContent: 'Projects', className: 'text-3xl md:text-4xl mb-6 lg:text-left' }),
                Div({ className: 'grid md:grid-cols-2 gap-10' },
                    ...projects.map(ProjectCard)
                )
            )
        ),

        BottomBanner()
    );
}
