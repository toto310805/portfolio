export interface Project {
    title: string;
    description: string;
    tags: string[];
    url: string;
}

// To add a project to the portfolio, just add an entry here.
export const projects: Project[] = [
    {
        title: 'Predictive maintenance application',
        description: 'A university project (SAE) carried out during the 5th semester of my degree.',
        tags: ['University project'],
        url: 'https://git-castres.iut-tlse3.fr/ssl5349a/s5_sae'
    },
    {
        title: 'Fleur Extension for VsCode',
        description: 'Brings the Fleur programming language to VsCode, with syntax highlighting and a dedicated color theme.',
        tags: ['TypeScript', 'VsCode API'],
        url: 'https://github.com/toto310805/fleurExtension'
    }
];
