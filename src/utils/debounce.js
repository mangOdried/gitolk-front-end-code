/**
 * Creates a debounced function that delays invoking `fn`
 * until after `delay` milliseconds have elapsed since the
 * last time the debounced function was invoked.
 */
export function debounce(fn, delay = 200) {
    let timer = null;
    return function (...args) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
            timer = null;
        }, delay);
    };
}
