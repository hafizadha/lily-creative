import { revalidatePath, revalidateTag } from "next/cache";
import { verifyAdmin } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | { tags?: string[] }
    | null;
  const allowed = new Set(["catalog", "settings"]);
  const tags = (body?.tags ?? ["catalog", "settings"]).filter((tag) =>
    allowed.has(tag),
  );

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }
  revalidatePath("/", "layout");

  return Response.json({ revalidated: true, tags });
}
