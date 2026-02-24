# Rhino Demo

Multi-brand monorepo built with Next.js 16 and Turborepo.

## Quick Start

```bash
pnpm install
pnpm dev --filter project-a    # Run specific brand
```

## Generate New Brand

```bash
pnpm generate:brand
```

Follow the prompts to configure:
- Brand name, colors, logo
- Menu position and icons
- Product card layout
- Feature flags

## Project Structure

```
apps/
├── template/              # Base template (don't run directly)
├── project-a/             # Generated brand
└── project-b/             # Generated brand

packages/
├── ui/                    # Shared UI components
├── types/                 # TypeScript types
├── config/                # Brand & jurisdiction configs
├── hooks/                 # Shared React hooks
├── services/              # API services & context
├── utils/                 # Utility functions
└── constants/             # Shared constants
```

## App Structure (DDD)

```
apps/{brand}/
├── app/[market]/          # Next.js routes
│   ├── page.tsx           # Route handler
│   └── loading.tsx        # Loading skeleton
├── modules/               # Feature modules
│   └── {feature}/
│       ├── components/    # Presentational components
│       └── containers/    # Data-fetching containers
└── components/            # App-level shared components
```

## Key Concepts

- **Brands**: Each app is a brand with its own theme, config, and port
- **Jurisdictions**: Market-specific content (`/en`, `/ca`)
- **Config-driven**: UI adapts based on brand config (menu position, product cards, etc.)

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev --filter {brand}` | Run brand dev server |
| `pnpm build --filter {brand}` | Build brand |
| `pnpm test` | Run tests |
| `pnpm generate:brand` | Create new brand |
