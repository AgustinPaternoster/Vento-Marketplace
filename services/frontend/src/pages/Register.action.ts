import httpClient from "../utils/httpClient";
import { redirect, type ActionFunctionArgs } from "react-router";
import { createAuthActionError, mapAuthActionError } from "../utils/authActionErrors";

export const registerAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const avatar = formData.get("avatar");

  if (!(avatar instanceof File) || avatar.size === 0) {
    return createAuthActionError("El avatar es obligatorio", 400);
  }

  try {
    const avatarFilename = `img_${crypto.randomUUID()}.webp`;
    const mediaFormData = new FormData();
    mediaFormData.append("names", avatarFilename);
    mediaFormData.append("avatar", avatar);

    const mediaResponse = await httpClient.post("/media/upload", mediaFormData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const uploadedAvatar = mediaResponse.data?.data?.files?.[0] ?? avatarFilename;

    await httpClient.post("/auth/signup", {
      name: String(formData.get("name") ?? ""),
      lastNames: String(formData.get("lastNames") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      avatarUrl: uploadedAvatar,
      lat: 20,
      lng: 20,
    });

    return redirect("/");
  } catch (error) {
    return mapAuthActionError("register", error);
  }
};
