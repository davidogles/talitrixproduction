<<<<<<< a84777bc974e5d9352dde629492241c78bb7eaa8
import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { useDomState } from "@html_builder/core/utils";
import { getImageSrc } from "@html_editor/utils/image";
||||||| 3b9e5bb8f71eb8ad7cf906629337ed7949143b35
import { BaseOptionComponent, useDomState } from "@html_builder/core/utils";
import { getImageSrc } from "@html_editor/utils/image";
=======
import { BaseOptionComponent, useDomState } from "@html_builder/core/utils";
import { getImageSrc, isImageCorsProtected } from "@html_editor/utils/image";
>>>>>>> c76d451f17c67bd3782071b7eb4b62b64e5d3733
import { getDataURLBinarySize } from "@html_editor/utils/image_processing";

const imageCacheSize = new Map();

export class ImageSize extends BaseOptionComponent {
    static template = "html_builder.ImageSize";

    setup() {
        super.setup();
        this.imagePostProcess = this.env.editor.shared.imagePostProcess;
        this.state = useDomState(async (el) => ({
            size: await this.getImageSize(el),
        }));
    }
    async getImageSize(el) {
        const src = getImageSrc(el);
        if (!src) {
            return;
        }
        let size;
        if (isBase64ImageSrc(src)) {
            size = getDataURLBinarySize(src);
        } else {
            if (imageCacheSize.has(src)) {
                size = imageCacheSize.get(src);
            } else {
                if (await isImageCorsProtected(el)) {
                    return;
                }
                size = await this.imagePostProcess.getProcessedImageSize(el);
                imageCacheSize.set(src, size);
            }
        }
        return `${(size / 1024).toFixed(1)} kB`;
    }
}
function isBase64ImageSrc(src) {
    // Check if it's a data URL with base64 encoding
    return src && src.startsWith("data:image/") && src.includes(";base64,");
}
