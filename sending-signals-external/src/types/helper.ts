declare global {
  interface ObjectConstructor {
    keys<T extends Record<string, unknown>>(o: T): UnionToTuple<keyof T>;
  }
}

export type Constructor<T extends new (...args: unknown[]) => unknown> = new (
  ...args: unknown[]
) => InstanceType<T>;

export type Valueof<T extends Record<keyof T, unknown>> = T[keyof T];

type UnionToIntersection<U> = (
  U extends never ? never : (arg: U) => never
) extends (arg: infer I) => void
  ? I
  : never;

export type UnionToTuple<T> =
  UnionToIntersection<T extends never ? never : (t: T) => T> extends (
    _: never,
  ) => infer W
    ? [...UnionToTuple<Exclude<T, W>>, W]
    : [];

/**
 * Extract all the deep nested Record's key.
 * Example: 
 * const c = {
      a: {
        b: {
          c: 123
        }
      },
      d: 10,
      e: {
        f: 11
      }
    }
    type NestedKey = ConvertToNestedKey<typeof c> // "a.b.c" | "d" | "e.f"
 */
export type ConvertToNestedKey<T> =
  T extends NonNullable<Record<string, unknown>>
    ? {
        [K in keyof T]-?: K extends string
          ? NonNullable<T[K]> extends Record<string, unknown>
            ? `${K}.${ConvertToNestedKey<NonNullable<T[K]>>}`
            : K
          : '';
      }[keyof T]
    : never;

/**
 * Only return a Record's nested key. Will exclude non-nested key.
 * Example: 
 * const c = {
      a: {
        b: {
          c: 123
        }
      },
      d: 10,
      e: {
        f: 11
      }
    }
    type NestedKey = OnlyNestedKey<typeof c> // "a.b.c" | "e.f"
 */
export type OnlyNestedKey<T extends Record<string, unknown>> = Extract<
  ConvertToNestedKey<T>,
  `${string}.${string}`
>;

/**
 * RequiredOnly<T, K> will need to pass in all the required K keys and the rest of the keys will be optional
 *
 * Example: RequiredOnly<{ a?: string, b: number, c: number }, 'a' | 'c'>, then the result will be { a: string, b?: number, c: number }
 */
export type RequiredOnly<
  T extends Record<string, unknown>,
  K extends keyof T,
> = Prettify<Required<Pick<T, K>> & Partial<Omit<T, K>>>;

/**
 * A type that cannot be undefined
 */
export type NonUndefined<T> = T extends undefined ? never : T;

/**
 * Prettify<T> is useful when you see a complex union type. It will make the type more readable by flattening the type and removing the intersection.
 *
 * Example:
 * type A = { a: string } & { b: number } // A is { a: string } & { b: number }
 * type B = Prettify<A> // B is { a: string, b: number }
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
};
