import { useState } from 'react';
import { getFormValues } from '../utils/formUtils';
import type { RegisterFormValues } from '../utils/formUtils';
import { validateForm } from '../utils/validateForm';
import type { FieldErrorKey } from '../errorDefinitions';
import { useFieldValidation } from './useFieldValidation';
import { useGeolocation } from '../../../hooks/useGeolocation';

export const useRegisterForm = () => {
  const [formErrors, setFormErrors] = useState<FieldErrorKey[]>([]);
  const { handleOnChange, handleOnBlur } = useFieldValidation(setFormErrors);
  const { coordinates, geoStatus, geoError } = useGeolocation();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const values: RegisterFormValues = getFormValues(form);

    const errors = validateForm(values);
    setFormErrors(errors);

    if (errors.length > 0) {
      e.preventDefault();
      return;
    }
  };

  return {
    coordinates,
    geoStatus,
    geoError,
    formErrors,
    handleOnChange,
    handleOnBlur,
    handleSubmit,
  };
};
