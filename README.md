Node.js 20 or later is required.

```bash
npm install
npm run dev
```

Production and quality checks:

```bash
npm run smoke
npm run format:check
```

Copy environment names to `.env.local` only when the related services are configured:

```bash
cp .env.example .env.local
```

No credentials or private values belong in this repository.
