import { ButtonOptions } from "../../elements/button.js";
import { config } from "../../CONFIG.js";
import { images } from "../../index.js";
import { FileUploader } from "../../files/openFiles.js";
import { loadPresetTextureSets } from "../../files/initDefaultImages.js";
import { GeneralUtil } from "../../util/generalUtil.js";
import { chooseImageModal } from "./chooseImage.js";
import {
    PRESET_ASSET_PACKS,
    presetTexturePath,
} from "./presetAssetCatalog.js";

const modal: HTMLElement = document.getElementById("modalAddButton")!;
const closeBtn: HTMLElement = document.getElementById("modalAddButtonClose") as HTMLElement;

const options = [
    {
        type: "texture",
        default: "assets/placeholder",
        name: "defaultTexture",
        displayName: "Default Texture",
    },
    {
        type: "texture",
        default: "assets/placeholder",
        name: "hoverTexture",
        displayName: "Hover Texture",
    },
    {
        type: "texture",
        default: "assets/placeholder",
        name: "pressedTexture",
        displayName: "Pressed Texture",
    },
    {
        type: "number",
        default: "0",
        name: "collectionIndex",
        displayName: "Collection Index",
    },
];

export async function addButtonModal(): Promise<ButtonOptions> {
    modal.style.display = "block";

    const form: HTMLElement = document.getElementsByClassName("modalAddButtonForm")[0] as HTMLFormElement;

    // Clears the form
    form.innerHTML = "";

    const intro = document.createElement("p");
    intro.textContent = "Escolha um tema para preencher normal, hover e pressionado automaticamente.";
    intro.className = "modalOptionHint";
    form.appendChild(intro);

    const packGrid = document.createElement("div");
    packGrid.className = "rag-preset-pack-grid";
    form.appendChild(packGrid);

    const selectedPack = document.createElement("div");
    selectedPack.className = "rag-selected-pack";
    selectedPack.textContent = "Nenhum tema selecionado";
    form.appendChild(selectedPack);

    const ensurePack = async (pack: typeof PRESET_ASSET_PACKS[number]) => {
        const files = Object.values(pack.button ?? {});
        const loaded = files.every((file) =>
            FileUploader.isFileUploaded(presetTexturePath(pack, file))
        );

        if (!loaded) {
            await loadPresetTextureSets(pack.set);
            config.texturePresets![pack.set] = true;
        }

        return files.every((file) =>
            FileUploader.isFileUploaded(presetTexturePath(pack, file))
        );
    };

    const setFields = (values: Record<string, string>) => {
        for (const element of Array.from(form.querySelectorAll<HTMLInputElement>("input[name]"))) {
            if (values[element.name]) {
                element.value = values[element.name]!;
                GeneralUtil.autoResizeInput(element);
            }
        }
    };

    let pendingPack: (typeof PRESET_ASSET_PACKS)[number] | undefined;
    for (const pack of PRESET_ASSET_PACKS) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "rag-preset-pack-button";
        button.textContent = pack.name;
        button.onclick = async () => {
            button.disabled = true;
            try {
                const available = await ensurePack(pack);
                if (!available) throw new Error("Assets do tema não foram carregados");

                pendingPack = pack;
                selectedPack.textContent = `Tema selecionado: ${pack.name}`;
                setFields({
                    defaultTexture: presetTexturePath(pack, pack.button!.normal),
                    hoverTexture: presetTexturePath(pack, pack.button!.hover),
                    pressedTexture: presetTexturePath(pack, pack.button!.pressed),
                });
            } catch (error) {
                console.error(error);
                selectedPack.textContent = "Não foi possível carregar esse tema";
            } finally {
                button.disabled = false;
            }
        };
        packGrid.appendChild(button);
    }

    const manualHint = document.createElement("p");
    manualHint.textContent = "Ou escolha cada textura manualmente abaixo:";
    manualHint.className = "modalOptionHint";
    form.appendChild(manualHint);

    const elements: HTMLInputElement[] = [];
    // Adds the options
    for (let option of options) {
        const input = document.createElement("input");
        input.autocomplete = "off";
        input.value = option.default!;

        if (option.type === "texture") {
            input.type = "text";
            input.readOnly = true;

            // Apply after added to DOM
            setTimeout(() => GeneralUtil.autoResizeInput(input));

            input.onclick = async function () {
                const filePath: string = await chooseImageModal();
                input.value = filePath;

                GeneralUtil.autoResizeInput(input);
            };
        } else {
            input.type = option.type;
        }

        input.name = option.name;
        input.className = "modalOptionInput";

        const label = document.createElement("label");
        label.textContent = `${option.displayName}: `;
        label.className = "modalOptionLabel";

        // Add the nodes
        form.appendChild(label);
        form.appendChild(input);
        form.appendChild(document.createElement("br"));

        elements.push(input);
    }

    // Make submit button
    const submit = document.createElement("input");
    submit.type = "submit";
    submit.value = "Create";
    submit.className = "modalSubmitButton";

    // Add submit button
    form.appendChild(submit);

    const fields: ButtonOptions = {};

    return new Promise((resolve: (textures: ButtonOptions) => void): void => {
        submit.onclick = () => {
            modal.style.display = "none";

            for (let element of elements) {
                console.log(element, element.value);
                fields[element.name] = element.value;
            }

            if (pendingPack) {
                fields.presetPack = pendingPack.id;
            }

            resolve(fields);
        };
    });
}

/**
 * Hides the add button modal
 */
closeBtn.onclick = () => {
    modal.style.display = "none";
};

/**
 * Closes the settings modal when the user clicks outside of it.
 * If the click event's target is the modal itself (indicating a click
 */
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};
