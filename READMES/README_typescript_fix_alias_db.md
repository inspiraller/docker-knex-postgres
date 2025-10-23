# How to fix typescript alias?
declare paths AND include folders in include (ie db)
```json
{
	"files": [],
	"compilerOptions": {

		"baseUrl": "./",
		"paths": {
			"@/*": ["./src/*"],
			 "@db/*": ["./db/*"],
			"@public/*": ["./public/*"],
			"@tests/*": ["./__tests__/*"]
		},
	},
  "include": ["src/types", "src/*", "src/**/*", "db/*", "db/**/*", "vite.config.ts"]
}
```


