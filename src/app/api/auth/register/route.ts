import { NextResponse } from "next/server";
import {
  createUserSessionToken,
  hashPassword,
  setUserSessionCookie,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { userRegisterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = userRegisterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Ya existe una cuenta con ese correo" },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        phone: parsed.data.phone,
        email,
        passwordHash,
        ...(parsed.data.childName && parsed.data.childBirthday
          ? {
              children: {
                create: {
                  name: parsed.data.childName,
                  birthday: new Date(parsed.data.childBirthday),
                },
              },
            }
          : {}),
      },
    });

    const token = await createUserSessionToken({
      userId: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });
    await setUserSessionCookie(token);

    return NextResponse.json(
      {
        ok: true,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/auth/register", error);
    return NextResponse.json({ error: "No se pudo crear la cuenta" }, { status: 500 });
  }
}
