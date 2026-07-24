import { NextResponse } from "next/server";
import {
  createUserSessionToken,
  loginUser,
  setUserSessionCookie,
} from "@/lib/auth";
import { userLoginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = userLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const session = await loginUser(parsed.data.email, parsed.data.password);
    if (!session) {
      return NextResponse.json({ error: "Correo o contraseña incorrectos" }, { status: 401 });
    }

    const token = await createUserSessionToken(session);
    await setUserSessionCookie(token);

    return NextResponse.json({ ok: true, user: session });
  } catch (error) {
    console.error("POST /api/auth/user-login", error);
    return NextResponse.json({ error: "Error al iniciar sesión" }, { status: 500 });
  }
}
