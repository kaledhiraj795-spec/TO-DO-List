# TypeScript Task Tracker CLI

A small task tracker that stores tasks in `tasks.json`. The CLI and JSON persistence are implemented in TypeScript with Jest tests.

## Install

```powershell
npm install
```

## Build and type-check

```powershell
npm run typecheck
npm run build
```

The compiled application is written to `dist/`.

## Run

```powershell
npm run todo -- help
npm run todo -- add "Write documentation"
npm run todo -- list
npm run todo -- complete 1
npm run todo -- delete 1
```

After building, the CLI can also be run with:

```powershell
node dist\cli.js list
```

Tasks persist in `tasks.json` in the directory where the command is run.

## Test

```powershell
npm test
```
