import { v2 as cloudinary } from "cloudinary";
import { verifyAdmin } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  const admin = await verifyAdmin(request);
  if (!admin) {
    return Response.json({ error: "Tidak dibenarkan." }, { status: 401 });
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return Response.json(
      { error: "Cloudinary belum disediakan." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as
    | { publicId?: string }
    | null;
  const publicId = body?.publicId;
  if (!publicId || !publicId.startsWith("tailoring/catalog/")) {
    return Response.json({ error: "publicId tidak sah." }, { status: 400 });
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const result = await cloudinary.uploader.destroy(publicId);
  return Response.json({ result: result.result });
}
