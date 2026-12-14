import { identify } from "../../../lib/server";
export async function DELETE(req: Request) {
  const identity = await identify(req);
  if (!identity)
    return Response.json({ error: "Authentication required" }, { status: 401 });
  const { error } = await identity.db.auth.admin.deleteUser(identity.user.id);
  return new Response(null, { status: error ? 502 : 204 });
}
