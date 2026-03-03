This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Estructura del proyecto

La estructura del proyecto está dividido en varias carpetas:

- [Carpeta de tipos] - Existe en country.ts dos tipos uno simplificado (Country) y otro con más detalles (CountryDetails) el simplificado se utilizará en la pagina de inicio mientras que el extenso en la pagina dedicada a cada país.
- [Carpeta de api] - En un archivo tenemos la conexión configurada a la API mediante axios en axios.ts y en otro archivo, country.ts, es donde guardamos las funciones para hacer las llamadas a la api.
- [Carpeta de componentes] - En la carpeta de componentes tenemos un componente, country, que lo usamos para crear la "card" de cada país en la pantalla de inicio. De esta forma reutilizamos código.
- [Página dedicada] - En la ruta country/[id] definimos la página dedicada para cada país donde la id es el país que queremos visualizar la información.


