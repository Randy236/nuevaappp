import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "happyjump2026";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.admin.upsert({
    where: { username },
    update: { passwordHash, name: "Encargada Happy Jump", role: "encargada" },
    create: {
      username,
      passwordHash,
      name: "Encargada Happy Jump",
      role: "encargada",
    },
  });

  const eventCount = await prisma.event.count();
  if (eventCount === 0) {
    await prisma.event.createMany({
      data: [
        {
          title: "Halloween Jump",
          description:
            "Concurso de disfraces, premios, decoración temática, música especial y dulces para niños. ¡Ven a saltar de miedo!",
          imageUrl: "",
          eventDate: new Date("2026-10-31T18:00:00"),
          status: "activo",
        },
        {
          title: "Navidad Happy Jump",
          description:
            "Taller de galletas, foto con Santa Jump y zona de trampolines con luces navideñas.",
          imageUrl: "",
          eventDate: new Date("2026-12-20T16:00:00"),
          status: "activo",
        },
        {
          title: "Día del Niño",
          description:
            "Actividades especiales, concursos y sorpresas para toda la familia.",
          imageUrl: "",
          eventDate: new Date("2026-08-15T15:00:00"),
          status: "activo",
        },
      ],
    });
  }

  const promoCount = await prisma.promotion.count();
  if (promoCount === 0) {
    const now = new Date();
    const end = new Date();
    end.setMonth(end.getMonth() + 3);

    await prisma.promotion.createMany({
      data: [
        {
          title: "Bienvenida Happy Jump",
          description: "10% de descuento en tu próxima visita por crear tu cuenta.",
          startDate: now,
          endDate: end,
          target: "registrados",
          status: "activo",
        },
        {
          title: "Promoción especial de cumpleaños",
          description: "20% de descuento en cumpleaños. Reserva con anticipación.",
          startDate: now,
          endDate: end,
          target: "cumpleanos",
          status: "activo",
        },
      ],
    });
  }

  console.log("Seed listo.");
  console.log(`Admin: ${username} / ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
