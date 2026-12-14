// Counts characters (Unicode code points) the way Postgres char_length does,
// so an emoji counts as 1, not as the 2 UTF-16 units String.length reports.
export function charCount(value: string): number {
  return [...value].length;
}
