<<<<<<< a84777bc974e5d9352dde629492241c78bb7eaa8
import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { useDomState } from "@html_builder/core/utils";
import { shouldPreventGifTransformation } from "@html_editor/main/media/image_post_process_plugin";
import { loadImageInfo, isWebGLEnabled } from "@html_editor/utils/image_processing";
||||||| 3b9e5bb8f71eb8ad7cf906629337ed7949143b35
import { BaseOptionComponent, useDomState } from "@html_builder/core/utils";
import { shouldPreventGifTransformation } from "@html_editor/main/media/image_post_process_plugin";
import { loadImageInfo, isWebGLEnabled } from "@html_editor/utils/image_processing";
=======
import { BaseOptionComponent, useDomState } from "@html_builder/core/utils";
import { getMimetypeBeforeShape } from "@html_builder/utils/image";
import { isImageSupportedForProcessing } from "@html_editor/main/media/image_post_process_plugin";
import { isWebGLEnabled } from "@html_editor/utils/image_processing";
>>>>>>> c76d451f17c67bd3782071b7eb4b62b64e5d3733
import { _t } from "@web/core/l10n/translation";

export class ImageFilterOption extends BaseOptionComponent {
    static template = "html_builder.ImageFilterOption";
    static props = {
        level: { type: Number, optional: true },
    };
    static defaultProps = {
        level: 0,
    };
    setup() {
        super.setup();
        this.state = useDomState(async (editingElement) => {
            const canUseGlFilter = isWebGLEnabled();
            const mimetype = await getMimetypeBeforeShape(editingElement);
            const showFilter = await isImageSupportedForProcessing(editingElement, mimetype);
            return {
                isCustomFilter: editingElement.dataset.glFilter === "custom",
                showFilter,
                disableFilter: !canUseGlFilter,
                tooltip: !canUseGlFilter ? _t("WebGL is not enabled on your browser.") : undefined,
            };
        });
    }
}
