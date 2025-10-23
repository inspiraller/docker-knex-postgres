# Docker build - missing includes
> Troubleshoot: 

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/dist/db/migrate' imported from /app/dist/db/main.js

This is because the typescript files file.ts, importing other files like this: import {x} from 'path' fail.
The imports must be converted to this: import {x} from '../path/file.js'

# How to fix?

1. **package.json** 
- type: module
- script: 
```json
"build": "tsc --project tsconfig.node.json && tsc-alias --project tsconfig.node.json && node ./fix-imports.js"
```

2. **tsconfig.json**
```
{
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "rootDir": ".",
    "moduleResolution": "node",
    "module": "ESNext",
    "noEmit": false,
    "allowImportingTsExtensions": false,
    "target": "ESNext",
    "outDir": "dist"
  },
  "include": ["src/types", "src/*", "src/**/*", "db/*", "db/**/*", "vite.config.ts"]
}
```

