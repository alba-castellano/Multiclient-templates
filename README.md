# Multiclient Landing

Proyecto Next.js limpio para crear landings por cliente sin errores de rutas en Vercel.

## Rutas incluidas

- `/` usa `config/clients/default.js`
- `/artesanal` usa `config/clients/artesanal.js`

## Como anadir otro cliente

1. Crea `config/clients/nombre-del-cliente.js`.
2. Exporta un objeto con la misma estructura que `default.js`.
3. Importalo en `config/clients/index.js`.
4. Anadelo al objeto `clients`.

## Comandos

```bash
npm install
npm run dev
npm run build
```

## Importante para Vercel

No cambies los nombres de carpetas:

- `app/page.jsx`
- `app/[client]/page.jsx`
- `config/clients/default.js`
- `config/clients/index.js`
- `jsconfig.json`

El alias `@/` funciona gracias a `jsconfig.json`.
