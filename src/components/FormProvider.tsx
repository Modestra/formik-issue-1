import {
    createContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';
import { useFormikContext } from 'formik';
import type { FormValidationContextValue } from '../types/form.types';

const FormValidationContext = createContext<
    FormValidationContextValue | undefined
>(undefined);

export function FormValidationProvider({
    children,
    onValidationFail,
}: {
    children: ReactNode;
    onValidationFail?: (errors: Record<string, string>) => void;
}) {
    const { submitCount, isValid, isSubmitting, errors } = useFormikContext();
    const lastHandled = useRef(0);

    const [validationFailed, setValidationFailed] = useState(false);
    const [lastErrors, setLastErrors] = useState<Record<string, string>>();

    useEffect(() => {
        if (submitCount > lastHandled.current && !isValid && !isSubmitting) {
            lastHandled.current = submitCount;

            //Запись для делегирования ошибок в родительский компонент
            const errs = errors as Record<string, string>;

            setValidationFailed(true);
            setLastErrors(errs);
            onValidationFail?.(errs);
        }
    }, [submitCount, isValid, isSubmitting, errors, onValidationFail]);

    const resetFailure = () => {
        setValidationFailed(false);
        setLastErrors(undefined);
    };

    return (
        <FormValidationContext.Provider
            value={{ validationFailed, lastErrors, resetFailure }}
        >
            {children}
        </FormValidationContext.Provider>
    );
}
