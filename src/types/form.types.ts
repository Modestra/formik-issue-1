export type FormValidationContextValue = {
    validationFailed: boolean;
    lastErrors: Record<string, string> | undefined;
    resetFailure: () => void;
};
