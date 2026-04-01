const RESPONSIVE_STYLE = 'max-width:100%;height:auto;display:inline-block;margin:10rpx auto;';

function stripAttributes(match) {
    return match
        .replace(/style=["'][^"']*["']/gi, '')
        .replace(/width=["'][^"']*["']/gi, '')
        .replace(/height=["'][^"']*["']/gi, '');
}

/**
 * Sanitize rich-text HTML to make embedded media responsive.
 */
export function sanitizeRichHtml(html) {
    if (!html) return '';

    let content = html
        .replace(/<video[^>]*>/gi, stripAttributes)
        .replace(/<img[^>]*>/gi, stripAttributes);

    content = content.replace(/style="[^"]+"/gi, (match) => {
        return match.replace(/width:[^;]+;/gi, 'max-width:100%;');
    });

    content = content.replace(/<br[^>]*\/>/gi, '');

    content = content
        .replace(/<video/gi, `<video style="${RESPONSIVE_STYLE}"`)
        .replace(/<img/gi, `<img style="${RESPONSIVE_STYLE}"`);

    return content;
}
