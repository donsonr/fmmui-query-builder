export const flattenSchemaForSearch = (node, path = []) => {
    if (!node) return [];
    return Object.entries(node).reduce((acc, [key, value]) => {
        const newPath = [...path, key];
        if (value.fields) {
            value.fields.forEach(field => {
                acc.push({ field, path: [...newPath, field].join(' > ') });
            });
        } else {
            acc.push(...flattenSchemaForSearch(value, newPath));
        }
        return acc;
    }, []);
};
