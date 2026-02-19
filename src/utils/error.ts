import { AxiosError } from 'axios';

type ErrorResponseData = {
  message?: string | string[];
  response?: {
    message?: string | string[];
  };
};

/**
 * handleAxiosError - Parses an error object (likely from Axios) into a human-readable string. / Розбирає об'єкт помилки (ймовірно від Axios) у зрозумілий людині рядок.
 * It handles nested error messages and arrays of errors. / Обробляє вкладені повідомлення та масиви помилок.
 * @param error - The error object to parse. / Об'єкт помилки для розбору.
 * @returns A formatted string containing the error message(s). / Відформатований рядок, що містить повідомлення про помилку(и).
 */
export const handleAxiosError = (error: unknown): string => {
  if (!(error instanceof AxiosError)) {
    return error instanceof Error ? error.message : 'An unexpected error occurred';
  }

  const data = error.response?.data;
  if (!data || typeof data !== 'object') {
    return error.message;
  }

  const errorData = data as ErrorResponseData;
  const message = errorData.message || errorData.response?.message;

  if (Array.isArray(message)) {
    return message.join('\n');
  }

  if (typeof message === 'string') {
    return message;
  }

  return error.message;
};
