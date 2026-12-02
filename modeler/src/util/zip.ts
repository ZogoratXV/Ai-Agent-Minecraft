import { execFileSync } from "node:child_process";

/**
 * Crea uno zip con le voci indicate (relative a `cwd`). Usa `zip` se c'è (Linux/Mac);
 * su Windows ripiega su `tar -a` (bsdtar, incluso in Windows 10/11), che sa scrivere .zip.
 */
export function makeZip(zipPath: string, cwd: string, entries: string[]) {
  try {
    execFileSync("zip", ["-r", "-q", zipPath, ...entries], { cwd, stdio: "ignore" });
    return;
  } catch {
    execFileSync("tar", ["-a", "-c", "-f", zipPath, ...entries], { cwd, stdio: "ignore" });
  }
}
