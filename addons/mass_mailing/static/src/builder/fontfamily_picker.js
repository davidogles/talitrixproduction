import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { MassMailingBuilderSelectLabel } from "./components/mass_mailing_builder_select_label";
import { _t } from "@web/core/l10n/translation";

const MAIL_FONT_FAMILIES = {
    Arial: "Arial,Helvetica Neue,Helvetica,sans-serif",
    "Courier New": "Courier New,Courier,Lucida Sans Typewriter,Lucida Typewriter,monospace",
    Georgia: "Georgia,Times,Times New Roman,serif",
    "Helvetica Neue": "Helvetica Neue,Helvetica,Arial,sans-serif",
    "Lucida Grande": "Lucida Grande,Lucida Sans Unicode,Lucida Sans,Geneva,Verdana,sans-serif",
    Tahoma: "Tahoma,Verdana,Segoe,sans-serif",
    "Times New Roman": "TimesNewRoman,Times New Roman,Times,Baskerville,Georgia,serif",
    "Trebuchet MS": "Trebuchet MS,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Tahoma,sans-serif",
    Verdana: "Verdana,Geneva,sans-serif",
};

const WEB_FONT_FAMILIES = {
    "Lucida Sans": "Lucida Sans,sans-serif",
    "Palatino Linotype": "Palatino Linotype,serif",
};

const GOOGLE_FONT_FAMILIES = {
    Aleo: "Aleo,serif",
    "Amatic SC": "Amatic SC,cursive",
    Anton: "Anton,sans-serif",
    "Barlow Condensed": "Barlow Condensed,sans-serif",
    Cabin: "Cabin,sans-serif",
    Catamaran: "Catamaran,sans-serif",
    Comfortaa: "Comfortaa,sans-serif",
    "DM Sans": "DM Sans,sans-serif",
    Dosis: "Dosis,sans-serif",
    Epilogue: "Epilogue,sans-serif",
    "Fira Sans": "Fira Sans,sans-serif",
    Inter: "Inter,sans-serif",
    "Josefin Sans": "Josefin Sans,sans-serif",
    Karla: "Karla,sans-serif",
    Lato: "Lato,sans-serif",
    Manrope: "Manrope,sans-serif",
    Merriweather: "Merriweather,serif",
    Montserrat: "Montserrat,sans-serif",
    Mukta: "Mukta,sans-serif",
    Mulish: "Mulish,sans-serif",
    "Noto Sans": "Noto Sans,sans-serif",
    Nunito: "Nunito,sans-serif",
    "Open Sans": "Open Sans,sans-serif",
    Oswald: "Oswald,sans-serif",
    "Playfair Display": "Playfair Display,serif",
    Poppins: "Poppins,sans-serif",
    Quicksand: "Quicksand,sans-serif",
    Raleway: "Raleway,sans-serif",
    Roboto: "Roboto,sans-serif",
    Rubik: "Rubik,sans-serif",
    Signika: "Signika,sans-serif",
    "Source Sans Pro": "Source Sans Pro,sans-serif",
    "Space Mono": "Space Mono,monospace",
    Ubuntu: "Ubuntu,sans-serif",
};

export const FONT_FAMILIES = {
    mail: {
        families: MAIL_FONT_FAMILIES,
        label: _t("Mail Fonts"),
        description: _t("Fonts supported by most mail clients."),
    },
    web: {
        families: WEB_FONT_FAMILIES,
        label: _t("Web Fonts"),
        description: _t("Fonts supported by most web browsers."),
    },
    google: {
        families: GOOGLE_FONT_FAMILIES,
        label: _t("Google Fonts"),
        description: _t("Fonts loaded from Google fonts. Not supported by all mail clients."),
    },
};

export class FontFamilyPicker extends BaseOptionComponent {
    static template = "mass_mailing.FontFamilyPicker";
    static components = {
        ...BaseOptionComponent.components,
        BuilderSelectLabel: MassMailingBuilderSelectLabel,
    };
    static props = {
        action: String,
        actionParam: Object,
        extraClass: { type: String, optional: true },
    };
    FONT_FAMILIES = FONT_FAMILIES;
}
