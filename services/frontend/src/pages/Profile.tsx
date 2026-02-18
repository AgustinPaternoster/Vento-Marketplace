import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import httpClient from "../utils/httpClient";

export const Profile = () => {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated, refreshSession } = useAuth();

  const [name, setName] = useState("");
  const [lastNames, setLastNames] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const apiBaseUrl = useMemo(
    () => (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, ""),
    []
  );

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (user) {
      setName(user.name ?? "");
      setLastNames(user.lastNames ?? "");
    }
  }, [user]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [isLoading, isAuthenticated, navigate]);

  const currentAvatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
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
        lat: user.coordinates.lat ?? 20,
        lng: user.coordinates.lng ?? 20,
      };

      if (newAvatarUrl) {
        payload.avatarUrl = newAvatarUrl;
      }

      await httpClient.put(`/auth/user/${user.id}`, payload);

      await refreshSession();
      setAvatarFile(null);
      setStatusMessage("Perfil actualizado correctamente");
    } catch (error) {
      setStatusMessage("No se pudo actualizar el perfil");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !user) {
    return <p>Loading profile...</p>;
  }

  return (
    <div>
      <h1>Perfil</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            minLength={2}
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="lastNames">Last names:</label>
          <input
            id="lastNames"
            name="lastNames"
            type="text"
            minLength={2}
            required
            value={lastNames}
            onChange={(event) => setLastNames(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input id="email" name="email" type="email" value={user.email} disabled />
        </div>

        <div>
          <p>Avatar actual:</p>
          {currentAvatarUrl ? (
            <img
              src={currentAvatarUrl}
              alt="Current avatar"
              style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover" }}
            />
          ) : (
            <p>Sin avatar</p>
          )}
        </div>

        <div>
          <label htmlFor="avatar">Nuevo avatar:</label>
          <input
            id="avatar"
            name="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => setAvatarFile(event.target.files?.[0] ?? null)}
          />
        </div>

        <button type="submit" disabled={isSaving}>
          {isSaving ? "Guardando..." : "Actualizar perfil"}
        </button>
      </form>

      {statusMessage ? <p>{statusMessage}</p> : null}
    </div>
  );
};