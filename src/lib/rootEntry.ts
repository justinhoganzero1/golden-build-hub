/** Browser home always shows the public listing; only installed shells wait for auth. */
export function rootEntry(installed: boolean, loading: boolean, signedIn: boolean) {
  if (!installed) return "store";
  if (loading) return "loading";
  return signedIn ? "oracle" : "welcome";
}