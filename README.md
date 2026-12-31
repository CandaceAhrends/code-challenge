# Portal Manager — Setup Instructions

A React / TypeScript application (built with Vite).
Please set it up and verify it runs before the session.

## Prerequisites

- Node.js 22.12 or above (npm is included)
- Git
- An IDE of your choice: VS Code, WebStorm, or IntelliJ IDEA Ultimate

## Open in your IDE

- **VS Code:** File → Open Folder and select this folder (the one
  containing `package.json`).
- **WebStorm / IntelliJ IDEA Ultimate:** File → Open and select this folder.

## Run the application

In a terminal in this folder:

```bash
npm ci
npm run dev
```

Then open http://localhost:5173. You should see the Portal Manager page.

If the terminal reports that `vite` is not found or not recognized, the
dependencies have not been installed. Run `npm ci` again and wait for it to
finish.

If `npm ci` fails, confirm that `node -v` shows 22.12 or above, delete the
`node_modules` folder, and try again.

If port 5173 is already in use, open the address shown in the terminal instead.
