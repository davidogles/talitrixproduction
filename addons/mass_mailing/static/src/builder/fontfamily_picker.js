import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { MassMailingBuilderSelectLabel } from "./components/mass_mailing_builder_select_label";
import { _t } from "@web/core/l10n/translation";

const EMAIL_SAFE_FONTS = {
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

const LIMITED_SUPPORT_FONTS = {
    Aleo: "Aleo,Georgia,serif",
    Anton: "Anton,Arial,sans-serif",
    "Barlow Condensed": "Barlow Condensed,Arial,sans-serif",
    Cabin: "Cabin,Arial,sans-serif",
    Catamaran: "Catamaran,Arial,sans-serif",
    Comfortaa: "Comfortaa,Arial,sans-serif",
    "DM Sans": "DM Sans,Arial,sans-serif",
    Dosis: "Dosis,Arial,sans-serif",
    Epilogue: "Epilogue,Arial,sans-serif",
    "Fira Sans": "Fira Sans,Arial,sans-serif",
    Inter: "Inter,Arial,sans-serif",
    "Josefin Sans": "Josefin Sans,Arial,sans-serif",
    Karla: "Karla,Arial,sans-serif",
    "Lucida Sans": "Lucida Sans,Arial,sans-serif",
    Lato: "Lato,Arial,sans-serif",
    Manrope: "Manrope,Arial,sans-serif",
    Merriweather: "Merriweather,Georgia,serif",
    Montserrat: "Montserrat,Arial,sans-serif",
    Mukta: "Mukta,Arial,sans-serif",
    Mulish: "Mulish,Arial,sans-serif",
    "Noto Sans": "Noto Sans,Arial,sans-serif",
    Nunito: "Nunito,Arial,sans-serif",
    "Open Sans": "Open Sans,Arial,sans-serif",
    Oswald: "Oswald,Arial,sans-serif",
    "Palatino Linotype": "Palatino Linotype,Georgia,serif",
    "Playfair Display": "Playfair Display,Georgia,serif",
    Poppins: "Poppins,Arial,sans-serif",
    Quicksand: "Quicksand,Arial,sans-serif",
    Raleway: "Raleway,Arial,sans-serif",
    Roboto: "Roboto,Arial,sans-serif",
    Rubik: "Rubik,Arial,sans-serif",
    Signika: "Signika,Arial,sans-serif",
    "Source Sans Pro": "Source Sans Pro,Arial,sans-serif",
    "Space Mono": "Space Mono,Courier New,monospace",
    Ubuntu: "Ubuntu,Arial,sans-serif",
};

export const FONT_FAMILIES = {
    mail: {
        families: EMAIL_SAFE_FONTS,
        label: _t("Email-safe fonts"),
        description: _t("Supported by most popular email clients"),
    },
    google: {
        families: LIMITED_SUPPORT_FONTS,
        label: _t("Limited-support fonts"),
        description: _t("A fallback font will be used for some email clients"),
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
