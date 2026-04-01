import { personalLogApi } from '../api/personalLog';
import { showApiResult } from '../api/index';
import { COS_BASE_URL } from './index';

const TINYMCE_API_KEY = 'ipl5c4nvtx8ac5m5cwd22a7fhsh82tcvyvids7pjvglh5s0q';

const MAX_IMAGE_SIZE_MB = 4;

function createImageUploadHandler() {
    return (blobInfo) =>
        new Promise((resolve, reject) => {
            if (blobInfo.blob().size / 1024 / 1024 > MAX_IMAGE_SIZE_MB) {
                reject({ message: `图片大小请控制在 ${MAX_IMAGE_SIZE_MB}M 以内`, remove: true });
                return;
            }
            const formData = new FormData();
            formData.append('personalLogImg', blobInfo.blob());
            personalLogApi.uploadImage(formData)
                .then((data) => {
                    const { data: res } = data;
                    if (!showApiResult(res)) {
                        reject({ message: '服务器错误图片上传失败', remove: true });
                        return;
                    }
                    resolve(COS_BASE_URL + res.data);
                })
                .catch((err) => {
                    reject({ message: '上传失败' + err, remove: true });
                });
        });
}

export function createTinymceConfig(options = {}) {
    const { height = 600, width = 960 } = options;
    return {
        selector: '#textarea',
        language_url: '/tinymce/langs/zh-Hans.js',
        language: 'zh-Hans',
        skin_url: '/tinymce/skins/ui/oxide',
        content_css: '/tinymce/skins/content/default/content.css',
        height,
        width,
        branding: false,
        menubar: true,
        promotion: false,
        plugins: 'image preview wordcount',
        toolbar:
            'code undo redo restoredraft | image | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | ' +
            'styleselect formatselect fontselect fontsizeselect lineheight | bullist numlist | blockquote subscript superscript removeformat | ' +
            'table media charmap emoticons hr pagebreak insertdatetime print preview | fullscreen | bdmap indent2em lineheight formatpainter axupimgs',
        images_upload_handler: createImageUploadHandler(),
    };
}

export { TINYMCE_API_KEY };
