
```

npm create vite@latest front -- --template react-ts
cd front
npm install primereact
npm install primeicons
npm install yaml
npm install @marcbachmann/cel-js

npm run dev

```

# Schema types

- string
- boolean
- integer
- number

- fields
- arrays


# Validation

validation:
  regex:
  CEL:
  errorMessage:

condition: <CEL expr>

# About client/server roles.

All validation are performed on server side. On unsuccessful, server reply with a map map[fieldName]ErrorMessage.
Required field validation are duplicated on client (optimization to decrease the number of exchange).
Conditional display is performed on the client.

# TODO:
- CEL
- Arrays type

# CEL
https://seifrajhi.github.io/blog/kubernetes-validation-cel/
https://kubernetes.io/docs/reference/using-api/cel/
