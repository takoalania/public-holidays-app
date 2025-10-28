import { TranslatedText } from "../types/apiTypes";

export const getTranslatedText = (
    textArray: TranslatedText[] | undefined,
    lang: string = 'EN',
): string => {
    return textArray?.find((t) => t.language === lang)?.text ?? '(No translation)';
}