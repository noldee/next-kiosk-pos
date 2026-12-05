import Logo from "../ui/Logo";
import AdminRoute from "./AdminRoute";
import { logoutAdmin } from "@/actions/admin-auth-actions";

const adminNavigation = [
  { url: "/admin/orders", text: "Órdenes", blank: false },
  { url: "/admin/products", text: "Productos", blank: false },
  { url: "/order/cafe", text: "Ver Quiosco", blank: true },
];

export default function AdminSidebar() {
  return (
    <>
      <Logo />
      <div className="space-y-3 ">
        <p className="mt-10 uppercase font-bold text-sm text-gray-600 text-center">
          Navegación
        </p>
        <nav className="flex flex-col">
          {adminNavigation.map((link) => (
            <AdminRoute key={link.url} link={link} />
          ))}
        </nav>
        <form action={logoutAdmin} className="mt-6 px-3">
          <button
            type="submit"
            className="w-full rounded border border-gray-300 px-4 py-2 text-left font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cerrar sesión
          </button>
        </form>
      </div>
    </>
  );
}
