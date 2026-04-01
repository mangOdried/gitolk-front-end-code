/**
 * Format a date to "YYYY-MM-DD HH:mm"
 */
export function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * Format a date to "YYYY-M-D"
 */
export function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/**
 * Mutate an array of objects, formatting the given date field in place.
 */
export function formatDateFieldInList(list, field) {
    if (!Array.isArray(list)) return;
    for (const item of list) {
        if (item[field]) {
            item[field] = formatDateTime(item[field]);
        }
    }
}

/**
 * @deprecated Use named exports instead
 */
export const Dates = {
    dateConversionMethod: formatDateFieldInList,
    singleDateConversion: formatDate,
};
