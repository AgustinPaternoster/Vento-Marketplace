import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Form, useActionData, useSubmit } from "react-router";
import { ButtonPrimary } from "../components/ButtonPrimary";
import httpClient from "../utils/httpClient";

type ProductActionResult =
  | {
      status: "error";
      message: string;
      code: number;
    }
  | {
      status: "success";
    }
  | undefined;

type CategoryNode = {
  id: number;
  name: string;
  subcategories?: CategoryNode[];
};

export const CreateProduct = () => {
  const actionData = useActionData() as ProductActionResult;
  const [categories, setCategories] = useState<CategoryNode[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState("");
  const [selectedThirdLevelCategoryId, setSelectedThirdLevelCategoryId] = useState("");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"loading" | "success" | "error">("loading");
  const [geoError, setGeoError] = useState<string>("");
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const submit = useSubmit();

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await httpClient.get("/catalog/categories/tree");
        const payload = response.data;
        setCategories(Array.isArray(payload.data) ? payload.data : []);
      } catch (error) {
        setCategoriesError("No se pudieron cargar las categorías");
      } finally {
        setIsLoadingCategories(false);
      }
    };

    void loadCategories();
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoStatus("error");
      setGeoError("Tu navegador no soporta geolocalización");
      return;
    }

    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setGeoStatus("success");
        setGeoError("");
      },
      (error) => {
        setGeoStatus("error");
        if (error.code === error.PERMISSION_DENIED) {
          setGeoError("Debes permitir la geolocalización para publicar");
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setGeoError("Tu ubicación no está disponible");
        } else {
          setGeoError("Error al obtener tu ubicación");
        }
      }
    );
  }, []);

  const selectedCategory = categories.find((category) => String(category.id) === selectedCategoryId) ?? null;
  const availableSubcategories = selectedCategory?.subcategories ?? [];
  const selectedSubcategory =
    availableSubcategories.find((subcategory) => String(subcategory.id) === selectedSubcategoryId) ?? null;
  const availableThirdLevelCategories = selectedSubcategory?.subcategories ?? [];
  const hasSubcategories = availableSubcategories.length > 0;
  const hasThirdLevelCategories = availableThirdLevelCategories.length > 0;
  const finalCategoryId = selectedThirdLevelCategoryId || selectedSubcategoryId || selectedCategoryId;
  const hasValidCategorySelection = Boolean(selectedCategoryId);
  const hasValidLocation = geoStatus === "success";
  const canSubmit = geoStatus === "success" && !isLoadingCategories && !categoriesError && hasValidCategorySelection;

  const handleImagesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const incomingFiles = Array.from(event.target.files ?? []);

    if (incomingFiles.length === 0) {
      return;
    }

    setSelectedImages((currentFiles) => [...currentFiles, ...incomingFiles]);
    event.target.value = "";
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setSelectedImages((currentFiles) => currentFiles.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.delete("images");

    selectedImages.forEach((file) => {
      formData.append("images", file);
    });

    submit(formData, {
      method: "post",
      encType: "multipart/form-data",
    });
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Publicar</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Nuevo producto</h1>
        <p className="text-sm text-slate-500">Completa los datos para crear tu anuncio</p>
      </div>

      {geoStatus === "loading" ? (
        <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-700">
          Obteniendo tu ubicación...
        </p>
      ) : null}
      {geoStatus === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{geoError}</p>
      ) : null}

      {isLoadingCategories ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
          Cargando categorías...
        </p>
      ) : null}
      {categoriesError ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {categoriesError}
        </p>
      ) : null}

      <Form
        method="post"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium text-slate-700">
            Título
          </label>
          <input
            id="title"
            name="title"
            type="text"
            minLength={3}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="text-sm font-medium text-slate-700">
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="price" className="text-sm font-medium text-slate-700">
              Precio (€)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min={1}
              step="0.01"
              required
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium text-slate-700">
              Categoría
            </label>
            <select
              id="category"
              name="category"
              required
              disabled={isLoadingCategories || Boolean(categoriesError)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100"
              value={selectedCategoryId}
              onChange={(event) => {
                setSelectedCategoryId(event.target.value);
                setSelectedSubcategoryId("");
                setSelectedThirdLevelCategoryId("");
              }}
            >
              <option value="" disabled>
                Selecciona una categoría
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedCategoryId && hasSubcategories ? (
          <div className="space-y-2">
            <label htmlFor="subcategory" className="text-sm font-medium text-slate-700">
              Subcategoría (opcional)
            </label>
            <select
              id="subcategory"
              name="subcategory"
              value={selectedSubcategoryId}
              onChange={(event) => {
                setSelectedSubcategoryId(event.target.value);
                setSelectedThirdLevelCategoryId("");
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            >
              <option value="">
                Sin subcategoría
              </option>
              {availableSubcategories.map((subcategory) => (
                <option key={subcategory.id} value={subcategory.id}>
                  {subcategory.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {selectedSubcategoryId && hasThirdLevelCategories ? (
          <div className="space-y-2">
            <label htmlFor="thirdLevelCategory" className="text-sm font-medium text-slate-700">
              Sub-subcategoría (opcional)
            </label>
            <select
              id="thirdLevelCategory"
              name="thirdLevelCategory"
              value={selectedThirdLevelCategoryId}
              onChange={(event) => {
                setSelectedThirdLevelCategoryId(event.target.value);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            >
              <option value="">
                Sin sub-subcategoría
              </option>
              {availableThirdLevelCategories.map((thirdLevelCategory) => (
                <option key={thirdLevelCategory.id} value={thirdLevelCategory.id}>
                  {thirdLevelCategory.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <input type="hidden" name="idCategory" value={finalCategoryId} />

        <div className="space-y-2">
          <label htmlFor="images" className="mb-2 block text-sm font-medium text-slate-700">
            Imágenes (opcional)
          </label>
          <ButtonPrimary
            type="button"
            onClick={() => {
              imageInputRef.current?.click();
            }}
            className="border border-slate-300 bg-white text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Elegir archivos
          </ButtonPrimary>
          <input
            ref={imageInputRef}
            id="images"
            name="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleImagesChange}
            className="sr-only"
          />
          <p className="text-xs text-slate-500">Formatos permitidos: JPG, PNG o WEBP. Máximo 2MB por archivo.</p>

          {selectedImages.length > 0 ? (
            <ul className="space-y-2">
              {selectedImages.map((image, index) => (
                <li
                  key={`${image.name}-${image.lastModified}-${index}`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                >
                  <span className="truncate pr-3">{image.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      handleRemoveImage(index);
                    }}
                    className="font-semibold text-red-600 hover:text-red-700"
                    aria-label={`Eliminar ${image.name}`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {coordinates ? (
          <>
            <input type="hidden" name="latitude" value={coordinates.latitude} />
            <input type="hidden" name="longitude" value={coordinates.longitude} />
          </>
        ) : null}

        {!hasValidLocation ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes tener ubicación disponible para publicar
          </p>
        ) : null}

        {!hasValidCategorySelection ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes seleccionar una categoría para publicar
          </p>
        ) : null}

        <ButtonPrimary
          type="submit"
          disabled={!canSubmit}
          className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Publicar producto
        </ButtonPrimary>
      </Form>

      {actionData?.status === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{actionData.message}</p>
      ) : null}
      {actionData?.status === "success" ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Producto publicado correctamente
        </p>
      ) : null}
    </div>
  );
};
