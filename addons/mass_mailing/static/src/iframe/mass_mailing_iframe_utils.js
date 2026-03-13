import { loadCSS } from "@web/core/assets";

const GOOGLE_FONTS = [
    "Aleo",
    "Amatic SC",
    "Anton",
    "Barlow Condensed",
    "Cabin",
    "Catamaran",
    "Comfortaa",
    "DM Sans",
    "Dosis",
    "Epilogue",
    "Fira Sans",
    "Inter",
    "Josefin Sans",
    "Karla",
    "Lato",
    "Manrope",
    "Merriweather",
    "Montserrat",
    "Mukta",
    "Mulish",
    "Noto Sans",
    "Nunito",
    "Open Sans",
    "Oswald",
    "Playfair Display",
    "Poppins",
    "Quicksand",
    "Raleway",
    "Roboto",
    "Rubik",
    "Signika",
    "Source Sans Pro",
    "Space Mono",
    "Ubuntu",
];

/**
 * Loads a set of Google Fonts into the given document's <head>.
 *
 * @param {Document} contentDocument - The document to inject the fonts into,
 *   typically `iframeElement.contentDocument`.
 * @returns {Promise<void>}
 */
export async function loadGoogleFonts(contentDocument) {
    try {
        const fontUrl =
            "https://fonts.googleapis.com/css2?" +
            GOOGLE_FONTS.map((f) => `family=${encodeURIComponent(f)}`).join("&") +
            "&display=swap";
        return await loadCSS(fontUrl, { targetDoc: contentDocument });
    } catch {
        // Fail silently if fonts.googleapis.com is unreachable, as these fonts are destined to be an extra option (not required)
    }
}
