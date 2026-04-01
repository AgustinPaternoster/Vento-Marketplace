import { Form, useActionData, Link } from "react-router";
import type { AuthActionError } from "../../utils/authActionErrors";
import { ButtonPrimary as Button } from "../../components/ButtonPrimary";

export const Login = () => {
  const actionData = useActionData() as AuthActionError | undefined;

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Vento</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Te damos la bienvenida</h1>
        <p className="text-sm text-slate-500">Accede a tu cuenta para continuar</p>
      </div>
      <Form method="post" className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              Contraseña
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-slate-900 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <Button type="submit" className="w-full bg-slate-900 text-white hover:bg-slate-800">
          Iniciar sesion
        </Button>
      </Form>

      <div className="text-center text-sm">
        <span className="text-slate-500">¿No tienes una cuenta? </span>
        <Link to="/register" className="font-semibold text-slate-900 hover:underline">
          Regístrate
        </Link>
      </div>

      {actionData?.status === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {actionData.message}
        </p>
      ) : null}
    </div>
  );
};

