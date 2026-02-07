import httpClient from "../utils/httpClient";
import type { ActionFunctionArgs } from "react-router";

export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const response = await httpClient.post("/auth/signin", {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  console.log("Response:", response.data);
  return null;
};
