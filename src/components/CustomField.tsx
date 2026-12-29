import { useField, useFormikContext } from 'formik';

export default function useCustomField<T>(name: string) {
    const [field, meta, helpers] = useField<T>(name);
    const { submitCount } = useFormikContext();
    const showError = meta.error && submitCount > 0;

    return { field, helpers, error: showError ? meta.error : undefined };
}
