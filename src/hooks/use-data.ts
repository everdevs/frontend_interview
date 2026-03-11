"use client";
interface DataResult {
  loading: boolean;
  data: null | Record<string, any>;
  error: null | Error;
}

export const useData = (): DataResult => {
  return {
    data: null,
    error: null,
    loading: false,
  };
};
