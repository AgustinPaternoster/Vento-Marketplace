import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useAuth } from "../contexts/AuthContext";
import httpClient from "../utils/httpClient";
import { useGeolocation } from "../hooks/useGeolocation";
import { Map } from "../components/Map";

export const Profile = () => {
  const { user, isLoading, refreshSession } = useAuth();

  const [name, setName] = useState("");
  const [lastNames, setLastNames] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const { coordinates, geoStatus, geoError } = useGeolocation();

  const apiBaseUrl = useMemo(
    () => (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, ""),
    []
  );

  useEffect(() => {
    if (user) {
      setName(user.name ?? "");
      setLastNames(user.lastNames ?? "");
    }
  }, [user]);



  const currentAvatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;
  const savedCoordinates = user?.coordinates;
  const mapCoordinates = coordinates
    ?? (savedCoordinates && savedCoordinates.lat !== null && savedCoordinates.lng !== null
      ? {
        lat: savedCoordinates.lat,
        lng: savedCoordinates.lng,
      }
      : null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      return;
    }

    if (!coordinates) {
      setStatusMessage("La geolocalización es obligatoria para actualizar el perfil");
      return;
    }

    setIsSaving(true);
    setStatusMessage(null);

    try {
      let newAvatarUrl: string | undefined;

      if (avatarFile) {
        const avatarFilename = `img_${crypto.randomUUID()}.webp`;
        const mediaFormData = new FormData();
        mediaFormData.append("names", avatarFilename);
        mediaFormData.append("avatar", avatarFile);

        const mediaResponse = await httpClient.post("/media/upload", mediaFormData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        newAvatarUrl = mediaResponse.data?.data?.files?.[0] ?? avatarFilename;
      }

      const payload: {
        name: string;
        lastNames: string;
        lat: number;
        lng: number;
        avatarUrl?: string;
      } = {
        name,
        lastNames,
        lat: coordinates.lat,
        lng: coordinates.lng,
      };

      if (newAvatarUrl) {
        payload.avatarUrl = newAvatarUrl;
      }

      await httpClient.put(`/auth/user/${user.id}`, payload);

      await refreshSession();
      setAvatarFile(null);
      setStatusMessage("Perfil actualizado correctamente");
    } catch {
      setStatusMessage("No se pudo actualizar el perfil");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !user) {
    return <p className="text-sm text-slate-500">Cargando perfil...</p>;
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Cuenta</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Perfil</h1>
        <p className="text-sm text-slate-500">Actualiza tus datos y ubicacion</p>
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-700">Avatar actual</p>
          <div className="mt-3 flex items-center gap-3">
            {currentAvatarUrl ? (
              <img
                src={currentAvatarUrl}
                alt="Avatar actual"
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-500">
                Sin avatar
              </div>
            )}
            <div className="space-y-2">
              <label htmlFor="avatar" className="text-sm font-medium text-slate-700">
                Nuevo avatar
              </label>
              <input
                id="avatar"
                name="avatar"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setAvatarFile(event.target.files?.[0] ?? null)}
                className="w-full rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-slate-700">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              minLength={2}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="lastNames" className="text-sm font-medium text-slate-700">
              Apellidos
            </label>
            <input
              id="lastNames"
              name="lastNames"
              type="text"
              minLength={2}
              required
              value={lastNames}
              onChange={(event) => setLastNames(event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={user.email}
            disabled
            className="w-full rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm text-slate-500"
          />
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-700">Tu ubicacion</p>
          <p className="mt-1 text-xs text-slate-500">
            Se usa para mostrar tu zona al resto de usuarios.
          </p>
          <div className="mt-3">
            {mapCoordinates ? (
              <Map
                latitude={mapCoordinates.lat}
                longitude={mapCoordinates.lng}
                height={260}
                className="border border-slate-200"
              />
            ) : (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
                Todavia no hay ubicacion disponible para mostrar en el mapa.
              </p>
            )}
          </div>
        </div>

        {geoStatus !== "success" ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes permitir el acceso a tu ubicación para continuar
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSaving || !coordinates}
          className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Guardando..." : "Actualizar perfil"}
        </button>
      </form>

      {statusMessage ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
          {statusMessage}
        </p>
      ) : null}
    </div>
  );
};
