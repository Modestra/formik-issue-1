import type { TextFieldProps } from '@mui/material/TextField';
import { useField } from 'formik';
import { useCallback, type ChangeEvent } from 'react';
import { TextField } from './text-field';
import useCustomField from './CustomField';

type FormikTextFieldProps = Omit<
    TextFieldProps,
    'name' | 'value' | 'onChange' | 'onBlur'
> & {
    name: string;
};

export function FormikTextField({
    name,
    helperText,
    ...restProps
}: FormikTextFieldProps) {
    const { field, error, helpers } = useCustomField<string | undefined>(name);
    const handleChange = useCallback(
        (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            if (event.target.value === '') {
                void helpers.setValue(undefined);
            } else {
                field.onChange(event);
            }
        },
        [field.onChange, helpers.setValue]
    );
    return (
        <TextField
            {...restProps}
            {...field}
            value={field.value ?? ''}
            onChange={handleChange}
            error={Boolean(error)}
            helperText={error ? error : helperText}
        />
    );
}
