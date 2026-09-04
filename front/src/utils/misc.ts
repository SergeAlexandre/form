
/*
WARNING: This function does not modify the object in place, but return a new, modified one.
It should be used:  myObj = setNestedValue(myObj, path, value)
This is intended fir useState usage, where the setter need a different value to refresh the screen.
*/
//
// export function setNestedValueCopy(obj: any, path: string, value: any) {
//     const keys = path.split(".");
//     const lastKey = keys.pop();
//     const newObj = { ...obj };
//     let curr = newObj;
//     for (const key of keys) {
//         curr[key] = { ...curr[key] };
//         curr = curr[key];
//     }
//     curr[lastKey!] = value;
//     return newObj;
// }

/*
This function modifies the object in place instead of creating a copy.
It should be used: setNestedValueInPlace(myObj, path, value)
This is useful when you want to modify the original object directly.

If you use this with React state, you must still call setState with a new object reference to trigger a re-render, e.g.:

        setData((prev: any) => {
            const next = {...prev}
            setNestedValue(next, field, e.value);
            return next
        })

*/

export function setNestedValue(obj: any, path: string, value: any) {
    const keys = path.split(".");
    const lastKey = keys.pop();
    let curr = obj;
    for (const key of keys) {
        if (curr[key] == null) {
            curr[key] = {};
        }
        curr = curr[key];
    }
    curr[lastKey!] = value;
}

export function getNestedValue(obj: any, path: string): any | undefined {
    const keys = path.split(".");
    let curr = obj;
    for (const key of keys) {
        if (curr == null) return undefined;
        curr = curr[key];
    }
    return curr;
}


/*
Builds the initial data object from a schema field list, applying each field's `default`.
Nesting is handled by recursion: every level returns an object relative to itself, which
the caller grafts under the parent field name. So field names are always used as-is here,
never prefixed with the parent path.
*/
export function buildDefaultData(fields: any[]) : object {
    const myData: object = {}
    fields.forEach((field) => {
        switch(field.type) {
            case "object":
                setNestedValue(myData, field.name, buildDefaultData(field.fields))
                break;
            default: {
                if (field.default !== undefined) {
                    setNestedValue(myData, field.name, field.default)
                }
                break;
            }
        }
    })
    return myData
}


//
// export function handleTextChange(setState: (updater: (prev: any) => any) => void) {
//     return (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         setState(prev => setNestedValue(prev, field, e.target.value));
//     };
// }
//
// export function handleBooleanChange(setState: (updater: (prev: any) => any) => void) {
//     return (field: string, e: { value: boolean }) => {
//         setState(prev => setNestedValue(prev, field, e.value));
//     };
// }
//
// export function handleNumberChange(setState: (updater: (prev: any) => any) => void) {
//     return (field: string, e: { value: number | null }) => {
//         setState(prev => setNestedValue(prev, field, e.value));
//     };
// }
//
// export function getMapValue(map: Map<string, any>, path: string): any {
//     const keys = path.split('.');
//     let curr: any = map;
//     for (let i = 0; i < keys.length; i++) {
//         if (!(curr instanceof Map)) return undefined;
//         if (i === keys.length - 1) return curr.get(keys[i]);
//         curr = curr.get(keys[i]);
//     }
//     return undefined;
// }
//
// export function setMapValue(map: Map<string, any>, path: string, value: any): Map<string, any> {
//     const keys = path.split('.');
//     const newMap = new Map(map);
//     let curr: any = newMap;
//     for (let i = 0; i < keys.length - 1; i++) {
//         let next = curr.get(keys[i]);
//         if (!(next instanceof Map)) {
//             next = new Map();
//         } else {
//             next = new Map(next);
//         }
//         curr.set(keys[i], next);
//         curr = next;
//     }
//     curr.set(keys[keys.length - 1], value);
//     return newMap;
// }
//
// export function mapToObject(map: Map<string, any>): any {
//     const obj: any = {};
//     for (const [key, value] of map.entries()) {
//         if (value instanceof Map) {
//             obj[key] = mapToObject(value);
//         } else {
//             obj[key] = value;
//         }
//     }
//     return obj;
// }

