import { useEffect, useMemo, useState, useRef } from 'react'; 
import type { FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';
import httpClient from '../utils/httpClient';
import { useGeolocation } from '../hooks/useGeolocation';
import { Map } from '../components/Map';
import { InputText } from '../components/InputText';

export const Profile = () => {
  const { user, isLoading, refreshSession } = useAuth();

  const [name, setName] = useState('');
  const [lastNames, setLastNames] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const { coordinates, geoStatus, geoError } = useGeolocation();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const apiBaseUrl = useMemo(() => (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, ''), []);
  
  const fileInputRef = useRef<HTMLInputElement>(null); 

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (user) {
      setName(user.name ?? '');
      setLastNames(user.lastNames ?? '');
    }
  }, [user]);

  const currentAvatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;
  const savedCoordinates = user?.coordinates;
  const mapCoordinates =
    coordinates ??
    (savedCoordinates && savedCoordinates.lat !== null && savedCoordinates.lng !== null
      ? {
        lat: savedCoordinates.lat,
        lng: savedCoordinates.lng,
      }
      : null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    if (!coordinates) {
      setStatusMessage('La geolocalización es obligatoria para actualizar el perfil');
      return;
    }

    setIsSaving(true);
    setStatusMessage(null);

    try {
      let newAvatarUrl: string | undefined;

      if (avatarFile) {
        const avatarFilename = `img_${crypto.randomUUID()}.webp`;
        const mediaFormData = new FormData();
        mediaFormData.append('names', avatarFilename);
        mediaFormData.append('avatar', avatarFile);

        const mediaResponse = await httpClient.post('/media/upload', mediaFormData, {
          headers: { 'Content-Type': 'multipart/form-data' },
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
      setPreviewUrl(null); 
      if (fileInputRef.current) fileInputRef.current.value = "";

      setStatusMessage('Perfil actualizado correctamente');
    } catch {
      setStatusMessage('No se pudo actualizar el perfil');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !user) {
    return <p className="text-sm text-slate-500 p-6">Cargando perfil...</p>;
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 py-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Cuenta</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Perfil</h1>
        <p className="text-sm text-slate-500">Actualiza tus datos y ubicación</p>
      </div>

      {geoStatus === 'loading' && (
        <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-700">Obteniendo tu ubicación...</p>
      )}
      {geoStatus === 'error' && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{geoError}</p>
      )}
      {geoStatus === 'success' && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">✓ Ubicación obtenida</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-slate-200 p-4 bg-white">
          <p className="text-sm font-medium text-slate-700">Avatar</p>
          <div className="mt-3 flex items-center gap-4">
            <div className="relative h-20 w-20">
              {previewUrl || currentAvatarUrl ? (
                <img
                  src={previewUrl ?? currentAvatarUrl ?? ''}
                  alt="Vista previa"
                  className={`h-20 w-20 rounded-full object-contain ring-2 ${previewUrl ? 'ring-[var(--color-primary)]' : 'ring-transparent'} transition-all`}
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Vento
                </div>
              )}

              {previewUrl && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] text-white shadow-sm">
                  ★
                </span>
              )}
            </div>

            <div className="flex-1 space-y-2">
              <label htmlFor="avatar" className="text-xs font-bold uppercase tracking-widest text-slate-500">
                {previewUrl ? 'Cambiar selección' : 'Actualizar foto'}
              </label>
              <input
                ref={fileInputRef}
                id="avatar"
                name="avatar"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  setAvatarFile(file);
                  if (file) setPreviewUrl(URL.createObjectURL(file));
                }}
                className="w-full cursor-pointer rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 focus:outline-none"
              />
               {previewUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setAvatarFile(null);
                    setPreviewUrl(null);
                    if (fileInputRef.current) fileInputRef.current.value = ""; 
                  }}
                  className="text-[10px] font-bold uppercase text-red-500 hover:underline cursor-pointer"
                >
                  Deshacer cambios
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <InputText
            id="name"
            name="name"
            label="Nombre"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <InputText
            id="lastNames"
            name="lastNames"
            label="Apellidos"
            required
            value={lastNames}
            onChange={(event) => setLastNames(event.target.value)}
          />
        </div>

        <InputText id="email" name="email" type="email" label="Email" value={user.email} disabled />

        <div className="rounded-xl border border-slate-200 p-4 bg-white">
          <p className="text-sm font-medium text-slate-700">Tu ubicación</p>
          <p className="mt-1 text-xs text-slate-500">Se usa para mostrar tu zona al resto de usuarios.</p>
          <div className="mt-3 overflow-hidden rounded-lg">
            {mapCoordinates ? (
              <Map
                latitude={mapCoordinates.lat}
                longitude={mapCoordinates.lng}
                height={260}
                className="border border-slate-200"
              />
            ) : (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700 italic">
                Todavía no hay ubicación disponible para mostrar en el mapa.
              </p>
            )}
          </div>
        </div>

        {geoStatus !== 'success' && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes permitir el acceso a tu ubicación para continuar
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving || !coordinates}
          className="cursor-pointer w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? 'Guardando...' : 'Actualizar perfil'}
        </button>
      </form>

      {statusMessage && (
        <p className={`rounded-lg border px-3 py-2 text-sm font-medium text-center ${statusMessage.includes('correctamente') ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
          {statusMessage}
        </p>
      )}
    </div>
  );
};