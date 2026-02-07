import type { LoaderFunctionArgs } from "react-router";

export const productLoader = async ({ params }: LoaderFunctionArgs) => {
  console.log("Logic before render product id: ", params.id);
  return null;
};
