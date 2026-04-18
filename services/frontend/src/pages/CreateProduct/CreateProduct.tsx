import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Form, useActionData, useSubmit } from 'react-router';
import { ButtonPrimary } from '../../components/ButtonPrimary';
import { useGeolocation } from '../../hooks/useGeolocation';
import { useCategories } from './hooks/useCategories';
import type { ProductActionResult } from './types';
import { InputText } from '../../components/InputText';
import { InputTextarea } from '../../components/InputTextarea/InputTextarea';
import { InputSelect } from '../../components/InputSelect/InputSelect';

export const CreateProduct = () => {
  const actionData = useActionData() as ProductActionResult;
  const { categories, isLoadingCategories, categoriesError } = useCategories();
  const { coordinates, geoStatus, geoError } = useGeolocation();
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('');
  const [selectedThirdLevelCategoryId, setSelectedThirdLevelCategoryId] = useState('');
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [draggedImageIndex, setDraggedImageIndex] = useState<number | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const submit = useSubmit();

  const selectedCategory =
    categories.find((category) => String(category.id) === selectedCategoryId) ?? null;
  const availableSubcategories = selectedCategory?.subcategories ?? [];
  const selectedSubcategory =
    availableSubcategories.find(
      (subcategory) => String(subcategory.id) === selectedSubcategoryId
    ) ?? null;
  const availableThirdLevelCategories = selectedSubcategory?.subcategories ?? [];
  const hasSubcategories = availableSubcategories.length > 0;
  const hasThirdLevelCategories = availableThirdLevelCategories.length > 0;
  const finalCategoryId =
    selectedThirdLevelCategoryId || selectedSubcategoryId || selectedCategoryId;
  const hasValidCategorySelection = Boolean(selectedCategoryId);
  const hasValidLocation = geoStatus === 'success';
  const canSubmit =
    geoStatus === 'success' &&
    !isLoadingCategories &&
    !categoriesError &&
    hasValidCategorySelection;

  const handleImagesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const incomingFiles = Array.from(event.target.files ?? []);

    if (incomingFiles.length === 0) {
      return;
    }

    setSelectedImages((currentFiles) => [...currentFiles, ...incomingFiles]);
    event.target.value = '';
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setSelectedImages((currentFiles) => currentFiles.filter((_, index) => index !== indexToRemove));
  };

  const reorderImages = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) {
      return;
    }

    setSelectedImages((currentFiles) => {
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

  const handleDragStartImage = (index: number) => {
    setDraggedImageIndex(index);
  };

  const handleDropImage = (targetIndex: number) => {
    if (draggedImageIndex === null) {
      return;
    }

    reorderImages(draggedImageIndex, targetIndex);
    setDraggedImageIndex(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    formData.delete('images');

    selectedImages.forEach((file) => {
      formData.append('images', file);
    });

    submit(formData, {
      method: 'post',
      encType: 'multipart/form-data',
    });
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Publicar</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Nuevo producto</h1>
        <p className="text-sm text-slate-500">Completa los datos para crear tu anuncio</p>
      </div>

      {geoStatus === 'loading' ? (
        <p className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-700">
          Obteniendo tu ubicación...
        </p>
      ) : null}
      {geoStatus === 'error' ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {geoError}
        </p>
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
        <InputText id="title" name="title" label="Título" minLength={3} required />

        <InputTextarea id="description" name="description" label="Descripción" required rows={4} />

        <div className="grid gap-4 sm:grid-cols-2">
          <InputText
            id="price"
            name="price"
            type="number"
            label="Precio (€)"
            min={1}
            step="0.01"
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
              setSelectedSubcategoryId('');
              setSelectedThirdLevelCategoryId('');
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
              setSelectedThirdLevelCategoryId('');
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
          <p className="text-xs text-slate-500">
            Formatos permitidos: JPG, PNG o WEBP. Máximo 2MB por archivo.
          </p>
          {selectedImages.length > 1 ? (
            <p className="text-xs text-slate-500">Arrastra y suelta para cambiar el orden.</p>
          ) : null}

          {selectedImages.length > 0 ? (
            <ul className="space-y-2">
              {selectedImages.map((image, index) => (
                <li
                  key={`${image.name}-${image.lastModified}-${index}`}
                  draggable
                  onDragStart={() => {
                    handleDragStartImage(index);
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                  }}
                  onDrop={() => {
                    handleDropImage(index);
                  }}
                  onDragEnd={() => {
                    setDraggedImageIndex(null);
                  }}
                  className={`flex cursor-grab items-center justify-between rounded-lg border px-3 py-2 text-sm text-slate-700 ${
                    draggedImageIndex === index
                      ? 'border-blue-300 bg-blue-50/70 opacity-80'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <span className="truncate pr-3">
                    {index + 1}. {image.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleRemoveImage(index);
                    }}
                    className="cursor-pointer font-semibold text-red-600 hover:text-red-700"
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
            <input type="hidden" name="latitude" value={coordinates.lat} />
            <input type="hidden" name="longitude" value={coordinates.lng} />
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

      {actionData?.status === 'error' ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {actionData.message}
        </p>
      ) : null}
      {actionData?.status === 'success' ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Producto publicado correctamente
        </p>
      ) : null}
    </div>
  );
};
