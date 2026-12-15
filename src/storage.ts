import { useState } from "react";
export function useStored<T>(
  key: string,
  initial: T,
  validate: (value: unknown) => value is T,
  onError: (message: string) => void,
): [T, (value: T) => boolean] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(`sd:${key}`);
      if (raw === null) return initial;
      const parsed: unknown = JSON.parse(raw);
      return validate(parsed) ? parsed : initial;
    } catch {
      return initial;
    }
  });
  function save(next: T) {
    try {
      localStorage.setItem(`sd:${key}`, JSON.stringify(next));
      setValue(next);
      return true;
    } catch {
      onError(
        "브라우저 저장 공간을 사용할 수 없어 저장하지 못했어요. 저장 설정을 확인해 주세요.",
      );
      return false;
    }
  }
  return [value, save];
}
export const isStrings = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === "string");
