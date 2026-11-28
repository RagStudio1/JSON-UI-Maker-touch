export type PresetAssetPack = {
    id: string;
    name: string;
    set: string;
    button?: {
        normal: string;
        hover: string;
        pressed: string;
    };
    backgrounds: Array<{
        id: string;
        name: string;
        file: string;
    }>;
};
export declare const PRESET_ASSET_PACKS: PresetAssetPack[];
export declare function presetTexturePath(pack: PresetAssetPack, file: string): string;
