# Reproduction formatjs polyfills with variable dynamic import

This project was bootstrapped with an ejected [Create React App](https://github.com/facebook/create-react-app) not to have typescript version problems.

In my example, I try to polyfill thanks to `@formatjs/intl-datetimeformat` but the problem is present for every `@formats` packages exposing some `locale-data`.

## Step to reproduce

- Install the packages

```bash
npm i
```

- Try to build 

```bash
npm run build
```


## Explanation of the problem

We can see that from version `7.0.0` of `@formatjs/intl-datetimeformat` is exposing thanks to `exports` property:

```json
{
  "exports": {
    ".": "./index.js",
    "./polyfill.js": "./polyfill.js",
    "./polyfill-force.js": "./polyfill-force.js",
    "./should-polyfill.js": "./should-polyfill.js",
    "./add-all-tz.js": "./add-all-tz.js",
    "./add-golden-tz.js": "./add-golden-tz.js",
    "./locale-data/*": "./locale-data/*"
  },
}
```

> **Note:** The commit is the following one https://github.com/formatjs/formatjs/commit/c717c1adee58ad9d7604c74a4bafca2628e2a0a8

The problem comes when projects want to dynamically import a variable locale:

```ts
await import(`@formatjs/intl-datetimeformat/locale-data/${locale}.js`)
```

> **Note:** You can see the code in the `App.tsx` file.

In this case, `webpack` will try to see if `@formatjs/intl-datetimeformat/locale-data` is accessible because `webpack` cannot know what will be the `locale` value -> the first non dynamic part.

But the problem is that each package, does not expose the `locale-data` folder only.


`"./locale-data/*": "./locale-data/*"` is nice if the dynamic import has no variable.


i.e. `await import('@formatjs/intl-datetimeformat/locale-data/en.js');` works fine.

> **Note**: A similar issue has been opened in 2023 when this `exports` has been tried but caused the same issue https://github.com/formatjs/formatjs/issues/4127.

## Solution

The solution is to expose the `locale-data` folder alone too.


```json
{
  "exports": {
    ".": "./index.js",
    "./polyfill.js": "./polyfill.js",
    "./polyfill-force.js": "./polyfill-force.js",
    "./should-polyfill.js": "./should-polyfill.js",
    "./add-all-tz.js": "./add-all-tz.js",
    "./add-golden-tz.js": "./add-golden-tz.js",
    "./locale-data/*": "./locale-data/*",
    "./locale-data": "./locale-data"
  },
}
```

