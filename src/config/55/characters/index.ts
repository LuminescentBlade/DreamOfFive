import { DoFArtist } from "@dof/src/models/enums";
import { Annelise55 } from "./annelise.config";
import { Bunny55 } from "./bunny.config";
import { Chongying55 } from "./chongying.config";
import { LingXing55 } from "./lingxing.config";
import { Feihu55 } from "./feihu.config";
import { LingHuo55 } from "./linghuo.config";
import { Kolbane55 } from "./kolbane.config";
import { Luanmei55 } from "./luanmei.config";
import { Xilei55 } from "./xilei.config";
import { Sanniang55 } from "./sanniang.config";
import { Shanhua55 } from "./shanhua.config";
import { Taiming55 } from "./taiming.config";
import { Thyra55 } from "./thyra.config";
import { Tingxi55 } from "./tingxi.config";
import { Volund55 } from "./volund.config";
import { Weiliang55 } from "./weiliang.config";
import { Yusheng55 } from "./yusheng.config";

export const Playable55 = [
    Thyra55,
    Kolbane55, 
    Volund55,
    Annelise55, 
    LingXing55,
    LingHuo55,
    Xilei55, 
    Tingxi55,
    Yusheng55, 
    Weiliang55,
    Feihu55, 
    Shanhua55,
    Bunny55,
    Sanniang55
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
