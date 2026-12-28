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
        title: 'Fleur Extension for VS Code',
        description: 'Brings the Fleur programming language to VS Code, with syntax highlighting and a dedicated color theme.',
        tags: ['TypeScript', 'VS Code API'],
        url: 'https://github.com/toto310805/fleurExtension'
    },
    {
        title: 'File sorter',
        description: 'Sorts all the files in a given folder.',
        tags: ['Python'],
        url: 'https://github.com/toto310805/trieur-de-fichiers'
    }
];
