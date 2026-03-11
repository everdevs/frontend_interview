"use client";

interface FibonacciResult {
  request: number;
  response: number;
  sequence: number[];
}

export const useFibonacci = (request: number): FibonacciResult => {
  const sequence = [0, 1];
  const response = sequence[request];

  return {
    request,
    response,
    sequence,
  };
};
