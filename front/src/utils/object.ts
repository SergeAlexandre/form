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

export function handleTextChange(setState: (updater: (prev: any) => any) => void) {
    return (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setState(prev => setNestedValue(prev, field, e.target.value));
    };
}

export function handleBooleanChange(setState: (updater: (prev: any) => any) => void) {
    return (field: string, e: { value: boolean }) => {
        setState(prev => setNestedValue(prev, field, e.value));
    };
}

export function handleNumberChange(setState: (updater: (prev: any) => any) => void) {
    return (field: string, e: { value: number | null }) => {
        setState(prev => setNestedValue(prev, field, e.value));
    };
} 