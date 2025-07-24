// import YAML from 'yaml'
// import FormTextField from "./formFields/FormTextField.tsx";
// import {useState} from "react";
// import {getNestedValue, setNestedValue} from "../utils/object.ts";
//
// interface DynamicFormProps {
//     onCancel?: () => void;
//     formLayout: string;
// }
// export default function DynamicForm({ onCancel, formLayout }: DynamicFormProps) {
//     const layout = YAML.parse(formLayout)
//     console.log(layout)
//
//
//     const isStrEmpty = (str: string | null) => {
//         return (!str || str.trim().length === 0)
//     }
//
//     const validate = (d: object) => {
//         let errs = {}
//         return errs
//     }
//     const getFieldError = (field: string): string | undefined => {
//         const e: string = getNestedValue(errors, field);
//         console.log("getFieldError("+field+")", e)
//         return e
//     }
//
//     const handleTextChange = (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//         setErrors(new Map())
//         setData((prev: any) => setNestedValue(prev, field, e.target.value));
//     };
//
//     const handleBooleanChange = (field: string, e: { value: boolean }) => {
//         setErrors(new Map())
//         setData((prev: any) => setNestedValue(prev, field, e.value));
//     };
//
//     const handleNumberChange = (field: string, e: { value: number | null }) => {
//         setErrors(new Map())
//         setData((prev: any) => setNestedValue(prev, field, e.value));
//     };
//
//
//     const handleApply = () => {
//         const errs = validate(data)
//         setErrors(errs)
//         console.log("errors.size=" + Object.keys(errs).length);
//         console.log("errors: ", errs)
//     };
//
//     const handleOk = () => {
//         alert(JSON.stringify(data, null, 2));
//     };
//
//     const handleCancel = () => {
//         if (onCancel) onCancel();
//     };
//
//
//
//
//     // A first loop to groom layout
//     layout.fields.map((field, i) => {
//         console.log("field#", i, ": " + field.name)
//         if (field.displayType === undefined) {
//             switch (field.type) {
//                 case "string": {
//                     field.displayType = "text"
//                     break
//                 }
//                 case "boolean": {
//                     field.displayType = "switch"
//                     break
//                 }
//                 default: {
//                     const err = "field#" + i + " (" + field.name + "):  No default displayType for type " + field.type
//                     console.log(err)
//                     throw new Error(err)
//                 }
//             }
//         }
//         if (field.label === undefined) {
//             field.label = field.name
//         }
//     })
//
//     let initialObj: object = {} // TODO: fullfil with default
//
//     const [data, setData] = useState<object>(initialObj);
//     const [ errors, setErrors] = useState<object>({})
//
//     return (
//         <>
//             {
//                 layout.fields.map((field, i) => (
//
//                 )
//                     switch (field.displayType) {
//                         case "text": {
//                             //console.log("field#", i, ": " + field.name + " Generate a FormTextField")
//                             <FormTextField id={field.name} field={field.name} label={field.label} value={data} onChange={} />;
//
//                             break;
//                         }
//                         case "switch": {
//                             break;
//                         }
//                     }
//                 })
//             }
//         </>
//     )
//
// }