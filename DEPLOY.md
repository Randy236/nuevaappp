# Desplegar Happy Jump Experience en Vercel

La app usa **PostgreSQL** (no SQLite) porque Vercel es serverless.

## 1) Base de datos gratis (Neon) — 2 minutos

1. Entra a [https://console.neon.tech](https://console.neon.tech) y crea cuenta (GitHub/Google).
2. **Create project** → nombre: `happyjump`.
3. En **Connection details** copia **dos** URLs:
   - **Pooled connection** → será `DATABASE_URL`
   - **Direct connection** → será `DIRECT_URL`
   - Ambas empiezan con `postgresql://...` y traen `sslmode=require`.

## 2) Variables de entorno

Copia `.env.example` a `.env` y pega las URLs de Neon:

```env
DATABASE_URL="postgresql://...pooler..."
DIRECT_URL="postgresql://...direct..."
AUTH_SECRET="pon-aqui-un-secreto-largo-aleatorio"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="happyjump2026"
```

Genera un secreto rápido en PowerShell:

```powershell
[Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])
```

## 3) Probar en local (opcional)

```bash
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

## 4) Subir a GitHub

1. Instala [Git for Windows](https://git-scm.com/download/win) si no lo tienes.
2. Crea un repo vacío en GitHub (ej. `happyqr`).
3. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Prepare Happy Jump for Vercel deploy"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/happyqr.git
git push -u origin main
```

## 5) Deploy en Vercel

1. Entra a [https://vercel.com](https://vercel.com) → **Add New Project**.
2. Importa el repo de GitHub.
3. Framework: **Next.js** (detectado solo).
4. En **Environment Variables** agrega:

| Nombre | Valor |
|--------|--------|
| `DATABASE_URL` | URL **Pooled** de Neon |
| `DIRECT_URL` | URL **Direct** de Neon |
| `AUTH_SECRET` | tu secreto largo |
| `ADMIN_USERNAME` | `admin` |
| `ADMIN_PASSWORD` | tu contraseña admin |

5. **Deploy**.

El build ya ejecuta `prisma migrate deploy` y crea las tablas.

## 6) Sembrar datos iniciales (admin + eventos)

Cuando el deploy termine, en Vercel → Project → **Settings** no hace falta nada extra. Desde tu PC, con la misma `DATABASE_URL` de Neon:

```bash
npm run db:seed
```

Eso crea el usuario admin y eventos/promos de ejemplo.

## 7) QR del local

Apunta el QR impreso a:

`https://TU-PROYECTO.vercel.app`

Admin: `https://TU-PROYECTO.vercel.app/admin/login`

## Checklist rápido

- [ ] Neon creado + `DATABASE_URL` copiada
- [ ] Variables en Vercel
- [ ] Repo en GitHub conectado a Vercel
- [ ] Deploy en verde
- [ ] `npm run db:seed` contra Neon
- [ ] Login admin funciona
- [ ] QR apunta a la URL de Vercel
