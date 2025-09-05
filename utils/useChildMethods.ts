// useChildMethods.ts
import { useImperativeHandle } from 'react';

export function useChildMethods<T>(
  ref: React.Ref<T | null>,
  methods: T
) {
  useImperativeHandle(ref, () => methods);
}
