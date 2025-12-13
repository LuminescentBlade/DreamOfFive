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
        court: {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Court',
            chapter: 1
        },
        disguise: {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            chapter: 2
        },
        casual: {
            artists: [DoFArtist.Lumi, DoFArtist.Sev],
            displayName: 'Casual',
            chapter: 3
        }
    }
};
