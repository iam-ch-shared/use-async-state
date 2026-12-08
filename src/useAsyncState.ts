import { useEffect, useState } from "react";

const isPromiseLike = <T>(
  value: T | PromiseLike<T>,
): value is PromiseLike<T> => {
  if (
    value === null ||
    (typeof value !== "object" && typeof value !== "function")
  ) {
    return false;
  }

  return "then" in value && typeof value.then === "function";
};

/**
 * Resolves a value or promise into React state.
 *
 * @returns The resolved value, or undefined until a promise resolves.
 */
export const useAsyncState = <T>(value: PromiseLike<T> | T): T | undefined => {
  const [state, setState] = useState<T>();

  useEffect(() => {
    let active = true;

    if (isPromiseLike(value)) {
      Promise.resolve(value).then((resolvedValue) => {
        if (active) setState(resolvedValue);
      });
    } else {
      setState(value);
    }

    return () => {
      active = false;
    };
  }, [value]);

  return state;
};
