import { DoFArtist } from "@dof/src/models/enums";

export const Annelise55 = {
    name: 'annelise',
    displayName: 'Tingbai',
    artists: [DoFArtist.Lumi, DoFArtist.Sev],
    profileName: 'Long Tingbai',
    characterStates: {
        player: 1
    },
    alt: {
        'c1-cutscene': {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Court',
            chapter: 1
        },
        'c2-combat': {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Disguise',
            chapter: 2
        },
        'c2-cutscene': {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Casual 1',
            chapter: 3
        },
        'c3-cutscene': {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Casual 2',
            chapter: 3
        },
        'c4': {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Funeral',
            chapter: 100
        }
    }
};
