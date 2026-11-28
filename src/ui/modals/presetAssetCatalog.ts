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

export const PRESET_ASSET_PACKS: PresetAssetPack[] = [
    {
        id: "eternal",
        name: "Eternal",
        set: "eternal_ore-ui_style",
        button: {
            normal: "eternal_default_button",
            hover: "eternal_hover_button",
            // Eternal has no separate pressed texture in the built-in pack.
            pressed: "eternal_default_button",
        },
        backgrounds: [
            { id: "default", name: "Background principal", file: "eternal_default_background" },
            { id: "secondary", name: "Background secundário", file: "eternal_secondary_background" },
            { id: "title", name: "Background de título", file: "eternal_default_title_background" },
            { id: "dialog", name: "Painel de diálogo", file: "eternal_dialog_panel" },
        ],
    },
    {
        id: "red",
        name: "Red",
        set: "red_ore-ui_style",
        button: {
            normal: "red_default_button",
            hover: "red_hover_button",
            pressed: "red_pressed_button",
        },
        backgrounds: [
            { id: "default", name: "Background principal", file: "red_default_background" },
            { id: "secondary", name: "Background secundário", file: "red_default_secondary_button" },
        ],
    },
    {
        id: "pink",
        name: "Pink",
        set: "pink_ore-ui_style",
        button: {
            normal: "pink_default_button",
            hover: "pink_hover_button",
            pressed: "pink_pressed_button",
        },
        backgrounds: [
            { id: "default", name: "Background principal", file: "pink_default_background" },
            { id: "secondary", name: "Background secundário", file: "pink_default_secondary_button" },
        ],
    },
    {
        id: "turquoise",
        name: "Turquoise",
        set: "turquoise_ore-ui_style",
        button: {
            normal: "turquoise_default_button",
            hover: "turquoise_hover_button",
            // Turquoise has no separate pressed texture in the built-in pack.
            pressed: "turquoise_default_button",
        },
        backgrounds: [
            { id: "default", name: "Background principal", file: "turquoise_default_background" },
        ],
    },
];

export function presetTexturePath(pack: PresetAssetPack, file: string): string {
    return `presets/textures/${pack.set}/${file}`;
}
