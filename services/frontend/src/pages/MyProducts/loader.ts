import axios from "axios";
import { redirect } from "react-router";
import type { LoaderFunctionArgs } from "react-router-dom";
import httpClient from "../../utils/httpClient";

export type MyProduct = {
  id: number;
  userId: number;
  title: string;
  description: string;
  price: number;
  state: string;
  createdAt: string;
  latitude: number;
  longitude: number;
  categoryId: number;
  categoryName: string;
  photos: Array<{ photoId: number; path: string; position: number }> | null;
};

type MyProductsSuccessResponse = {
  status: "success";
  data: MyProduct[];
};

type MyProductsErrorResponse = {
  status: "error";
  message?: string;
  code?: number | string;
};

export type VendorData = {
  id: number;
  name: string;
  avatarUrl?: string | null;
  rating?: number;
}

export type ArticleProduct = MyProduct & {
  vendor: VendorData;
};

type ArticleSuccessResponse = {
  status: "success";
  data: ArticleProduct;
};

export const myProductsLoader = async (): Promise<MyProduct[] | Response> => {
  try {
    const response = await httpClient.get<
      MyProductsSuccessResponse | MyProductsErrorResponse
    >("/catalog/listings/mine");

    if (response.data.status !== "success") {
      return [];
    }

    console.log("Loaded user products:", response.data.data);
    return response.data.data ?? [];
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return redirect("/login");
    }

    console.error("Failed to load user products:", error);
    return [];
  }
};

export const articleLoader = async ({ params }: LoaderFunctionArgs): Promise<ArticleProduct | Response> => {
  const {id} = params;
  if (!id) {
    throw new Response("Product ID is required", { status: 400 });
  }

  try {
    const response = await httpClient.get<
      ArticleSuccessResponse | MyProductsErrorResponse
    >(`/catalog/listings/${id}`);

    if (response.data.status !== "success") {
      throw new Response(response.data.message || "Failed to load product", { status: 500 });
    }
    console.log("Loaded product details:", response.data.data);
    return response.data.data;
  } catch (error: unknown) {
    console.error("Failed to load product details:", error);
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return redirect("/login");
    }
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Response("Product not found", { status: 404 });
    }
    throw new Response("Failed to load product details", { status: 500 });
  }
}