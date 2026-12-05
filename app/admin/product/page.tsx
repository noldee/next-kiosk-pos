import { redirect } from "next/navigation";

export default function AdminProductRedirect() {
  redirect("/admin/products");
}
