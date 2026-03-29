type RecordKey = string | number | symbol;

type ArrToObject<T extends RecordKey, U extends readonly T[] = readonly T[]> = {
  [P in U[number]]: P;
};

/**
 * @param arr pass in array or tuple. If contains duplicated values, it will only return 1 key value pair
 * @returns an object that key value are same as the value of the array
 *
 * example:
 * arrToObj([1, 2, 3]) => { 1: 1, 2: 2, 3: 3 }
 * arrToObj(['a', 'b', 'c']) => { a: 'a', b: 'b', c: 'c' }
 * arrToObj(['a', 'b', 'c', 'a']) => { a: 'a', b: 'b', c: 'c' }
 */
export const arrToObj = <T extends RecordKey>(
  arr: readonly T[],
): ArrToObject<T> => {
  return arr.reduce(
    (prev, curr) => {
      if (!(curr in prev)) {
        prev[curr] = curr;
      }
      return prev;
    },
    {} as { [key in T]: T },
  ) as ArrToObject<T>;
};

type ReversedKeyValueObj<T extends { readonly [key: RecordKey]: RecordKey }> = {
  [P in T[keyof T]]: {
    [K in keyof T]: T[K] extends P ? K : never;
  }[keyof T];
};

/**
 *
 * @param obj passed in obj should be a const, otherwise cannot get intellisense,
 * obj must have uniq values, otherwise may give override value
 * @returns the reversed key value pair
 *
 * example:
 * reverseKeyValue({ a: 'b', b: 'c', c: 'a' } as const) => { b: 'a', c: 'b', a: 'c' }
 */
export const reverseKeyValue = <T extends { [key: RecordKey]: RecordKey }>(
  obj: T,
): ReversedKeyValueObj<T> => {
  const result: ReversedKeyValueObj<T> = {} as ReversedKeyValueObj<T>;

  for (const [key, value] of Object.entries(obj)) {
    result[value as keyof typeof result] = key;
  }
  return result;
};
