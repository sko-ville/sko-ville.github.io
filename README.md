# Shader Gradient Site

A minimal one-page site using `@shadergradient/react` as a full-screen animated
background.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Project Shape

- `app/page.tsx`: the single page shell
- `app/ShaderBackdrop.tsx`: the ShaderGradient React component
- `app/globals.css`: full-screen layout styles
- `.openai/hosting.json`: Sites hosting metadata

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build and verify the rendered page metadata

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [ShaderGradient React](https://github.com/ruucm/shadergradient)
