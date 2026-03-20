[![npm (scoped)](https://img.shields.io/npm/v/@xstd/constructor-types.svg)](https://www.npmjs.com/package/@xstd/constructor-types)
![npm](https://img.shields.io/npm/dm/@xstd/constructor-types.svg)
![NPM](https://img.shields.io/npm/l/@xstd/constructor-types.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/constructor-types.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/constructor-types

Typescript class constructor types.

## 📦 Installation

```shell
yarn add @xstd/constructor-types
# or
npm install @xstd/constructor-types --save
```

## 📜 Documentation

```ts
type Constructor<GArguments extends readonly any[], GInstance> = abstract new (
...args: GArguments
) => GInstance;
```


```ts
type AbstractConstructor<GArguments extends readonly any[], GInstance> = abstract new (
  ...args: GArguments
) => GInstance;
```
