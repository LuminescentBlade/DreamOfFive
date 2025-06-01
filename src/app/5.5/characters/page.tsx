'use client';

import { Characters55 } from "@dof/src/config/55/characters";
import { IRenderCharacterConfig, IRenderItemConfig, RenderCharacter, UnitSheet } from "@dof/src/lib";
import { useState, useEffect } from "react";

let unitSheetData: { [key: string]: IRenderItemConfig[] } = {};
let init = false;
let forceAll: boolean | undefined;
let characters: RenderCharacter[];

export default function Character55Page(){
    let chapterLimit = 99;
    const forceAllKey = 'asf';


    let activeCharacter: any;
    const [characterPageState, updateCharacterPage] = useState({
        chapterLimit,
        unitSheetData,
        activeCharacter,
        forceAll
    });

    useEffect(() => {
        if (forceAll == null) {
            const forceAllData = window.localStorage.getItem(forceAllKey);
            forceAll = false;

            if (forceAllData) {
                forceAll = forceAllData === `${true}`;
                if (forceAll) {
                    chapterLimit = 99;
                }
            } else {
                window.localStorage.setItem(forceAllKey, `false`);
            }
            if (!init) {
                characters = Characters55.map((character: any) => new RenderCharacter(character, (name:string)=>`/mugs/characters/5.5/${name}.png`));
                unitSheetData = parseCharacters(chapterLimit);
                init = true;
            }
            updateCharacterPage({ ...characterPageState, forceAll, unitSheetData, chapterLimit });
        }
    });

    function onCharacterClick(characterData: any) {
        if (characterData.displayProfile) {
            return () => {
                updateCharacterPage({ ...characterPageState, activeCharacter: characterData });
            }
        }
    }

    function parseCharacters(chapter: number) {
        const getRenderOrder = (item: IRenderCharacterConfig) => item.renderOrder;
        const sort = (items: any[]) => items.sort((a, b) => getRenderOrder(a) - getRenderOrder(b));

        const baseConfig: { [key: string]: any[] } = {
            player: [],
            enemy: [],
            npc: [],
        };
        const parsedConfig = characters.reduce((config, character) => {
            character.currentChapter = { chapter };
            const results = character.data;
            if (results) {
                config[results.type]?.push(results);
            }
            return config;
        },
            baseConfig
        );

        return {
            player: sort(parsedConfig.player),
            enemy: sort(parsedConfig.enemy),
            npc: sort(parsedConfig.npc)
        }
    }

    function clearCharacter() {
        updateCharacterPage({ ...characterPageState, activeCharacter: undefined });
    }

    function chapterSelect(value: string) {
        const chapter = parseFloat(value);
        const newChapterLimit = chapter;
        unitSheetData = parseCharacters(chapter);
        updateCharacterPage({ ...characterPageState, chapterLimit: newChapterLimit, unitSheetData })
    }

    function toggleForceAll() {
        forceAll = !forceAll;
        window.localStorage.setItem(forceAllKey, `${forceAll}`);
        if (forceAll && characterPageState.chapterLimit !== 99) {
            updateCharacterPage({ ...characterPageState, forceAll, chapterLimit: 99, unitSheetData: parseCharacters(99) });

        } else {
            updateCharacterPage({ ...characterPageState, forceAll });
        }
    }
    return<>
        {/* <UnitSheet data={characterPageState.unitSheetData} artistConfig={DoFArtistConfig} getOnClick={getClickFunction} renderControls={renderSpriteSheetControls} /> */}
        <UnitSheet data={characterPageState.unitSheetData} artistConfig={{}}></UnitSheet>
    </>;
}