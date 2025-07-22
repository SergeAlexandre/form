export function setNestedValue(obj: any, path: string, value: any) {
    const keys = path.split(".");
    const lastKey = keys.pop();
    const newObj = { ...obj };
    let curr = newObj;
    for (const key of keys) {
        curr[key] = { ...curr[key] };
        curr = curr[key];
    }
    curr[lastKey!] = value;
    return newObj;
} 