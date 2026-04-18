import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Form, useActionData, useLoaderData, useSubmit } from "react-router";
import { ButtonPrimary } from "../../components/ButtonPrimary";
import { InputText } from "../../components/InputText";
import { InputTextarea } from "../../components/InputTextarea/InputTextarea";
import { InputSelect } from "../../components/InputSelect/InputSelect";
import { useCategories } from "../CreateProduct/hooks/useCategories";
import type { EditProductActionResult, EditProductLoaderData } from "./types";

type CategoryPath = {
  categoryId: string;
  subcategoryId: string;
  thirdLevelCategoryId: string;
};

const EMPTY_CATEGORY_PATH: CategoryPath = {
  categoryId: "",
  subcategoryId: "",
  thirdLevelCategoryId: "",
};

const findCategoryPath = (targetCategoryId: number, categories: ReturnType<typeof useCategories>["categories"]): CategoryPath => {
  for (const category of categories) {
    if (category.id === targetCategoryId) {
      return {
        categoryId: String(category.id),
        subcategoryId: "",
        thirdLevelCategoryId: "",
      };
    }

    for (const subcategory of category.subcategories ?? []) {
      if (subcategory.id === targetCategoryId) {
        return {
          categoryId: String(category.id),
          subcategoryId: String(subcategory.id),
          thirdLevelCategoryId: "",
        };
      }

      for (const thirdLevelCategory of subcategory.subcategories ?? []) {
        if (thirdLevelCategory.id === targetCategoryId) {
          return {
            categoryId: String(category.id),
            subcategoryId: String(subcategory.id),
            thirdLevelCategoryId: String(thirdLevelCategory.id),
          };
        }
      }
    }
  }

  return EMPTY_CATEGORY_PATH;
};

export const EditProduct = () => {
  const loaderData = useLoaderData() as EditProductLoaderData;
  const actionData = useActionData() as EditProductActionResult;
  const submit = useSubmit();
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const apiBaseUrl = useMemo(() => (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, ""), []);
  const { categories, isLoadingCategories, categoriesError } = useCategories();

  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState("");
  const [selectedThirdLevelCategoryId, setSelectedThirdLevelCategoryId] = useState("");
  const [keptExistingPaths, setKeptExistingPaths] = useState<string[]>(loaderData.existingPhotos);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [draggedExistingImageIndex, setDraggedExistingImageIndex] = useState<number | null>(null);
  const [draggedNewImageIndex, setDraggedNewImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (categories.length === 0 || selectedCategoryId) {
      return;
    }

    const categoryPath = findCategoryPath(loaderData.categoryId, categories);
    setSelectedCategoryId(categoryPath.categoryId);
    setSelectedSubcategoryId(categoryPath.subcategoryId);
    setSelectedThirdLevelCategoryId(categoryPath.thirdLevelCategoryId);
  }, [categories, selectedCategoryId, loaderData.categoryId]);

  const selectedCategory =
    categories.find((category) => String(category.id) === selectedCategoryId) ?? null;
  const availableSubcategories = selectedCategory?.subcategories ?? [];
  const selectedSubcategory =
    availableSubcategories.find((subcategory) => String(subcategory.id) === selectedSubcategoryId) ??
    null;
  const availableThirdLevelCategories = selectedSubcategory?.subcategories ?? [];

  const hasSubcategories = availableSubcategories.length > 0;
  const hasThirdLevelCategories = availableThirdLevelCategories.length > 0;
  const finalCategoryId =
    selectedThirdLevelCategoryId ||
    selectedSubcategoryId ||
    selectedCategoryId ||
    String(loaderData.categoryId || "");
  const hasValidCategorySelection = Boolean(finalCategoryId);
  const canSubmit = !isLoadingCategories && !categoriesError && hasValidCategorySelection;

  const previewableNewImages = useMemo(
    () =>
      newImages.map((image, index) => ({
        id: `${image.name}-${image.lastModified}-${index}`,
        name: image.name,
        url: URL.createObjectURL(image),
      })),
    [newImages]
  );

  useEffect(() => {
    return () => {
      previewableNewImages.forEach((image) => {
        URL.revokeObjectURL(image.url);
      });
    };
  }, [previewableNewImages]);

  const handleNewImagesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const incomingFiles = Array.from(event.target.files ?? []);

    if (incomingFiles.length === 0) {
      return;
    }

    setNewImages((currentFiles) => [...currentFiles, ...incomingFiles]);
    event.target.value = "";
  };

  const handleRemoveExistingImage = (pathToRemove: string) => {
    setKeptExistingPaths((currentPaths) => currentPaths.filter((path) => path !== pathToRemove));
  };

  const handleRemoveNewImage = (indexToRemove: number) => {
    setNewImages((currentFiles) => currentFiles.filter((_, index) => index !== indexToRemove));
  };

  const reorderExistingImages = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) {
      return;
    }

    setKeptExistingPaths((currentPaths) => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= currentPaths.length ||
        toIndex >= currentPaths.length
      ) {
        return currentPaths;
      }

      const reorderedPaths = [...currentPaths];
      const [movedPath] = reorderedPaths.splice(fromIndex, 1);

      if (!movedPath) {
        return currentPaths;
      }

      reorderedPaths.splice(toIndex, 0, movedPath);
      return reorderedPaths;
    });
  };

  const reorderNewImages = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) {
      return;
    }

    setNewImages((currentFiles) => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= currentFiles.length ||
        toIndex >= currentFiles.length
      ) {
        return currentFiles;
      }

      const reorderedFiles = [...currentFiles];
      const [movedFile] = reorderedFiles.splice(fromIndex, 1);

      if (!movedFile) {
        return currentFiles;
      }

      reorderedFiles.splice(toIndex, 0, movedFile);
      return reorderedFiles;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.delete("images");
    formData.delete("existingPhotoPaths");

    keptExistingPaths.forEach((path) => {
      formData.append("existingPhotoPaths", path);
    });

    newImages.forEach((file) => {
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Editar</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Editar anuncio</h1>
        <p className="text-sm text-slate-500">Actualiza la información de tu producto</p>
      </div>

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
        <InputText
          id="title"
          name="title"
          label="Título"
          placeholder={loaderData.title}
          defaultValue={loaderData.title}
          minLength={3}
          required
        />

        <InputTextarea
          id="description"
          name="description"
          label="Descripción"
          placeholder={loaderData.description}
          defaultValue={loaderData.description}
          required
          rows={4}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <InputText
            id="price"
            name="price"
            type="number"
            label="Precio (€)"
            min={1}
            step="0.01"
            placeholder={String(loaderData.price)}
            defaultValue={String(loaderData.price)}
            required
          />

          <InputSelect
            id="category"
            name="category"
            label="Categoría"
            required
            disabled={isLoadingCategories || Boolean(categoriesError)}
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
          </InputSelect>
        </div>

        {selectedCategoryId && hasSubcategories ? (
          <InputSelect
            id="subcategory"
            name="subcategory"
            label="Subcategoría (opcional)"
            value={selectedSubcategoryId}
            onChange={(event) => {
              setSelectedSubcategoryId(event.target.value);
              setSelectedThirdLevelCategoryId("");
            }}
          >
            <option value="">Sin subcategoría</option>
            {availableSubcategories.map((subcategory) => (
              <option key={subcategory.id} value={subcategory.id}>
                {subcategory.name}
              </option>
            ))}
          </InputSelect>
        ) : null}

        {selectedSubcategoryId && hasThirdLevelCategories ? (
          <InputSelect
            id="thirdLevelCategory"
            name="thirdLevelCategory"
            label="Sub-subcategoría (opcional)"
            value={selectedThirdLevelCategoryId}
            onChange={(event) => {
              setSelectedThirdLevelCategoryId(event.target.value);
            }}
          >
            <option value="">Sin sub-subcategoría</option>
            {availableThirdLevelCategories.map((thirdLevelCategory) => (
              <option key={thirdLevelCategory.id} value={thirdLevelCategory.id}>
                {thirdLevelCategory.name}
              </option>
            ))}
          </InputSelect>
        ) : null}

        <input type="hidden" name="idCategory" value={finalCategoryId} />
        <input type="hidden" name="latitude" value={String(loaderData.latitude)} />
        <input type="hidden" name="longitude" value={String(loaderData.longitude)} />

        <div className="space-y-2">
          <label htmlFor="images" className="mb-2 block text-sm font-medium text-slate-700">
            Imágenes
          </label>

          <ButtonPrimary
            type="button"
            onClick={() => {
              imageInputRef.current?.click();
            }}
            className="border border-slate-300 bg-white text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Añadir imágenes
          </ButtonPrimary>

          <input
            ref={imageInputRef}
            id="images"
            name="images"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleNewImagesChange}
            className="sr-only"
          />

          <p className="text-xs text-slate-500">
            Puedes conservar, quitar o añadir imágenes antes de guardar los cambios.
          </p>
          {keptExistingPaths.length > 1 || previewableNewImages.length > 1 ? (
            <p className="text-xs text-slate-500">Arrastra y suelta para cambiar el orden.</p>
          ) : null}

          {keptExistingPaths.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Imágenes actuales
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {keptExistingPaths.map((path, index) => (
                  <li
                    key={path}
                    draggable
                    onDragStart={() => {
                      setDraggedExistingImageIndex(index);
                    }}
                    onDragOver={(event) => {
                      event.preventDefault();
                    }}
                    onDrop={() => {
                      if (draggedExistingImageIndex === null) {
                        return;
                      }

                      reorderExistingImages(draggedExistingImageIndex, index);
                      setDraggedExistingImageIndex(null);
                    }}
                    onDragEnd={() => {
                      setDraggedExistingImageIndex(null);
                    }}
                    className={`relative overflow-hidden rounded-lg border ${
                      draggedExistingImageIndex === index
                        ? "border-blue-300 bg-blue-50/70 opacity-80"
                        : "border-slate-200"
                    }`}
                  >
                    <img
                      src={`${apiBaseUrl}/media/${path}`}
                      alt="Imagen actual del anuncio"
                      className="h-28 w-full object-cover"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleRemoveExistingImage(path);
                      }}
                      className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-white"
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {previewableNewImages.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nuevas imágenes
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {previewableNewImages.map((image, index) => (
                  <li
                    key={image.id}
                    draggable
                    onDragStart={() => {
                      setDraggedNewImageIndex(index);
                    }}
                    onDragOver={(event) => {
                      event.preventDefault();
                    }}
                    onDrop={() => {
                      if (draggedNewImageIndex === null) {
                        return;
                      }

                      reorderNewImages(draggedNewImageIndex, index);
                      setDraggedNewImageIndex(null);
                    }}
                    onDragEnd={() => {
                      setDraggedNewImageIndex(null);
                    }}
                    className={`relative overflow-hidden rounded-lg border ${
                      draggedNewImageIndex === index
                        ? "border-blue-300 bg-blue-50/70 opacity-80"
                        : "border-slate-200"
                    }`}
                  >
                    <img src={image.url} alt={image.name} className="h-28 w-full object-cover" />
                    <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleRemoveNewImage(index);
                      }}
                      className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-white"
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {!hasValidCategorySelection ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700">
            Debes seleccionar una categoría para actualizar
          </p>
        ) : null}

        <ButtonPrimary
          type="submit"
          disabled={!canSubmit}
          className="w-full bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Guardar cambios
        </ButtonPrimary>
      </Form>

      {actionData?.status === "error" ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {actionData.message}
        </p>
      ) : null}
    </div>
  );
};
