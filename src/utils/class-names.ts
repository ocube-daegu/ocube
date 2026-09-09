type ClassName = string | false | null | undefined;

/** Joins conditional CSS module class names while discarding inactive values. */
export function classNames(...values: ClassName[]) {
  return values.filter(Boolean).join(" ");
}
