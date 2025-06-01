import { DoFArtist } from "@dof/src/models/enums";
import { Annelise55 } from "./annelise.config";
import { Bunny55 } from "./bunny.config";
import { Chongying55 } from "./chongying.config";
import { Elvira55 } from "./elvira.config";
import { Feihu55 } from "./feihu.config";
import { Inga55 } from "./inga.config";
import { Kolbane55 } from "./kolbane.config";
import { Luanmei55 } from "./luanmei.config";
import { Ravna55 } from "./ravna.config";
import { Sanniang55 } from "./sanniang.config";
import { Shanhua55 } from "./shanhua.config";
import { Taiming55 } from "./taiming.config";
import { Thyra55 } from "./thyra.config";
import { Torvald55 } from "./torvald.config";
import { Volund55 } from "./volund.config";
import { Weiliang55 } from "./weiliang.config";
import { Yusheng55 } from "./yusheng.config";

export const Playable55 = [
    Thyra55,
    Kolbane55, 
    Volund55,
    Annelise55, 
    Elvira55,
    Inga55,
    Ravna55, 
    Torvald55,
    Weiliang55,
    Feihu55, 
    Shanhua55,
    Sanniang55, 
    Bunny55
];

export const Characters55 = [
    ...Playable55,
    {
        name: 'xiaoqiong',
        displayName: 'Xiaoqiong',
        artists: [DoFArtist.Lumi],
        profileName: 'Xiaoqiong',
        characterStates: {
            npc: 1
        }
    },
    {
        name: 'taifeng',
        displayName: 'Taifeng',
        artists: [DoFArtist.Lumi],
        profileName: 'Taifeng',
        characterStates: {
            npc: 1
        }
    },
    Taiming55,
    Chongying55,
    Yusheng55, 
    Luanmei55,
    {
        name: 'sensei',
        displayName: 'sensei',
        artists: [DoFArtist.Lumi],
        profileName: 'Sensei',
        characterStates: {
            npc: 5
        }
    },
    {
        name: 'sanghuai',
        displayName: 'Sanghuai',
        artists: [DoFArtist.Lumi],
        profileName: 'Sanghuai',
        characterStates: {
            enemy: 3
        }
    }
];
