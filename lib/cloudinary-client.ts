type SignatureResponse = {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  folder: string;
  allowedFormats: string;
};

type CloudinaryUploadResponse = {
  secure_url: string;
  public_id: string;
  error?: { message?: string };
};

export async function uploadProductImage(
  file: File,
  token: string,
): Promise<{ url: string; publicId: string }> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Fail mesti imej.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Saiz imej mesti kurang daripada 5 MB.");
  }

  const signatureResponse = await fetch("/api/cloudinary/sign", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!signatureResponse.ok) {
    const payload = (await signatureResponse.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(payload?.error ?? "Cloudinary belum disediakan.");
  }

  const signature = (await signatureResponse.json()) as SignatureResponse;
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", signature.apiKey);
  body.append("timestamp", String(signature.timestamp));
  body.append("signature", signature.signature);
  body.append("folder", signature.folder);
  body.append("allowed_formats", signature.allowedFormats);

  const upload = await fetch(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
    { method: "POST", body },
  );

  const result = (await upload.json()) as CloudinaryUploadResponse;
  if (!upload.ok || !result.secure_url) {
    throw new Error(result.error?.message ?? "Muat naik imej gagal.");
  }

  return { url: result.secure_url, publicId: result.public_id };
}

export async function deleteCloudinaryImage(
  publicId: string,
  token: string,
): Promise<void> {
  await fetch("/api/cloudinary/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ publicId }),
  }).catch(() => undefined);
}
