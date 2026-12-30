import { getAuth } from "@/lib/auth";
import { signInOn } from "@/lib/sign-in";

/** GitHub and Google send people back to /api/auth/callback/<provider>. Better Auth does the rest. */
const handle = (request: Request) => (signInOn ? getAuth().handler(request) : new Response(null, { status: 404 }));

export { handle as GET, handle as POST };
