import { Form, useActionData } from "react-router";
import { useState, useEffect } from "react";
import type { AuthActionError } from "../utils/authActionErrors";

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
    <div>
      <h1>Register</h1>
      {geoStatus === "loading" && (
        <p style={{ color: "blue", margin: "16px 0" }}>Obteniendo tu ubicación...</p>
      )}
      {geoStatus === "error" && (
        <p style={{ color: "red", margin: "16px 0" }}>{geoError}</p>
      )}
      {geoStatus === "success" && (
        <p style={{ color: "green", margin: "16px 0" }}>✓ Ubicación obtenida</p>
      )}
      <Form method="post" encType="multipart/form-data" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" minLength={2} required />
        </div>
        <div>
          <label htmlFor="lastNames">Last names:</label>
          <input type="text" id="lastNames" name="lastNames" minLength={2} required />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" minLength={8} required />
        </div>
        <div>
          <label htmlFor="avatar">Avatar (opcional):</label>
          <input type="file" id="avatar" name="avatar" accept="image/jpeg,image/png,image/webp" />
        </div>

        {coordinates && (
          <input type="hidden" name="lat" value={coordinates.lat} />
        )}
        {coordinates && (
          <input type="hidden" name="lng" value={coordinates.lng} />
        )}

        {geoStatus !== "success" && (
          <p style={{ color: "orange", marginBottom: "16px", fontWeight: "bold" }}>
            Debes permitir el acceso a tu ubicación para continuar
          </p>
        )}

        <button type="submit" disabled={!coordinates}>Register</button>
      </Form>

      {actionData?.status === "error" ? <p>{actionData.message}</p> : null}
    </div>
  );
};
