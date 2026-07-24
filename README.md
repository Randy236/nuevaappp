# Happy Jump Experience

Plataforma web interactiva por código QR para Happy Jump.

## Fases incluidas

### Fase 1
- Vista pública del cliente (menú QR)
- Solicitud de canciones
- Próximos eventos
- Calificación de experiencia
- Redes sociales
- Panel privado (canciones, reseñas, eventos)

### Fase 2
- Registro e inicio de sesión de clientes
- Perfil / mi cuenta
- Historial de visitas + QR de check-in
- Cumpleaños de niños
- Promociones personalizadas
- Panel admin: clientes, promociones y escáner

## Requisitos

- Node.js 20+
- PostgreSQL (local, Neon o similar)

## Arranque local

1. Copia `.env.example` a `.env` y completa `DATABASE_URL` + `AUTH_SECRET`.
2. Instala y prepara la DB:

```bash
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

- Cliente: http://localhost:3000
- Admin: http://localhost:3000/admin/login

### Credenciales por defecto

- Usuario: `admin`
- Contraseña: `happyjump2026`

## Deploy a Vercel

Sigue la guía paso a paso en [`DEPLOY.md`](./DEPLOY.md).

## QR

Apunta el código QR del local a la URL pública del sitio (home `/`).
