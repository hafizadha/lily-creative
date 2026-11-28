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

  const timestamp = Math.round(Date.now() / 1000);
  const folder = "tailoring/catalog";
  const allowedFormats = "jpg,jpeg,png,webp";

  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder, allowed_formats: allowedFormats },
    apiSecret,
  );

  return Response.json({
    cloudName,
    apiKey,
    timestamp,
    signature,
    folder,
    allowedFormats,
  });
}
