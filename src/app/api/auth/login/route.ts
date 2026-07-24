import { NextResponse } from "next/server";
import {
  createSessionToken,
  loginAdmin,
  setSessionCookie,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 400 });
    }

    const session = await loginAdmin(parsed.data.username, parsed.data.password);
    if (!session) {
      return NextResponse.json({ error: "Usuario o contraseña incorrectos" }, { status: 401 });
    }

    const token = await createSessionToken(session);
    await setSessionCookie(token);

    return NextResponse.json({ ok: true, admin: session });
  } catch {
    return NextResponse.json({ error: "Error al iniciar sesión" }, { status: 500 });
  }
}
