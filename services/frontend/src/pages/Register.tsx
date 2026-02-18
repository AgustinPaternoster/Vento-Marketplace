import { Form, useActionData } from "react-router";
import { useState, useEffect } from "react";
import type { AuthActionError } from "../utils/authActionErrors";
import { ButtonPrimary as Button } from "../components/ButtonPrimary";

export const Register = () => {
  const actionData = useActionData() as AuthActionError | undefined;
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"loading" | "success" | "error">("loading");
  const [geoError, setGeoError] = useState<string>("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoStatus("error");
      setGeoError("Tu navegador no soporta geolocalización");
      return;
    }

    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setCoordinates(coords);
        setGeoStatus("success");
        setGeoError("");
      },
      (error) => {
        setGeoStatus("error");
        if (error.code === error.PERMISSION_DENIED) {
          setGeoError("Debes permitir la geolocalización para registrarte");
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setGeoError("Tu ubicación no está disponible");
        } else {
          setGeoError("Error al obtener tu ubicación");
        }
      }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!coordinates) {
      e.preventDefault();
      alert("No se pudo obtener tu ubicación. Por favor, verifica los permisos de geolocalización.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Vento</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Crear cuenta</h1>
        <p className="text-sm text-slate-500">Completa tus datos para empezar</p>
      </div>
      {geoStatus === "loading" ? (
        <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-700">
          Obteniendo tu ubicación...
        </p>
      ) : null}
      {geoStatus === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {geoError}
        </p>
      ) : null}
      {geoStatus === "success" ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          ✓ Ubicación obtenida
        </p>
      ) : null}
      <Form method="post" encType="multipart/form-data" onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            minLength={2}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="lastNames" className="text-sm font-medium text-slate-700">
            Last names
          </label>
          <input
            type="text"
            id="lastNames"
            name="lastNames"
            minLength={2}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>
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
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            minLength={8}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="avatar" className="text-sm font-medium text-slate-700">
            Avatar (opcional)
          </label>
          <input
            type="file"
            id="avatar"
            name="avatar"
            accept="image/jpeg,image/png,image/webp"
            className="w-full rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
          />
        </div>

        {coordinates ? <input type="hidden" name="lat" value={coordinates.lat} /> : null}
        {coordinates ? <input type="hidden" name="lng" value={coordinates.lng} /> : null}

        {geoStatus !== "success" ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes permitir el acceso a tu ubicación para continuar
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={!coordinates}
          className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Register
        </Button>
      </Form>

      {actionData?.status === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {actionData.message}
        </p>
      ) : null}
    </div>
  );
};
