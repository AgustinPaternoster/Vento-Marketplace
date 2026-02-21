import httpClient from "../utils/httpClient";
import { redirect, type ActionFunctionArgs } from "react-router";
import { mapAuthActionError } from "../utils/authActionErrors";
import { notifyAuthStateChanged } from "../utils/authEvents";

export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();

  try {
    await httpClient.post("/auth/signin", {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    });

    notifyAuthStateChanged();

    return redirect("/");
  } catch (error) {
    return mapAuthActionError("login", error);
  }
};
