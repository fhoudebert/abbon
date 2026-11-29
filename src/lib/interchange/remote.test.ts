import { describe, expect, it } from "vitest";
import {
  RemoteError,
  fileNameFromUrl,
  normalizePackageUrl,
  remoteError,
} from "./remote";

describe("import par adresse", () => {
  it("corrige les adresses de page GitHub en adresses du fichier brut", () => {
    expect(
      normalizePackageUrl(
        "  https://github.com/fhoudebert/Abbon/blob/main/dist/Abbon-x-1.0.0.qcm ",
      ),
    ).toBe(
      "https://raw.githubusercontent.com/fhoudebert/Abbon/main/dist/Abbon-x-1.0.0.qcm",
    );
    expect(
      normalizePackageUrl(
        "https://github.com/o/d/raw/branche/a/b.gift?plain=1",
      ),
    ).toBe("https://raw.githubusercontent.com/o/d/branche/a/b.gift");
    const autre =
      "https://fhoudebert.github.io/abbon/questionnaires/fr/jardin/Abbon-jardin-elevages-0.2.1.qcm";
    expect(normalizePackageUrl(autre)).toBe(autre);
    expect(normalizePackageUrl("http://192.168.1.20/qcm/x.qcm")).toBe(
      "http://192.168.1.20/qcm/x.qcm",
    );
  });

  it("tire le nom du fichier de l'adresse", () => {
    expect(fileNameFromUrl("https://exemple.fr/qcm/Mon%20QCM.gift?x=1")).toBe(
      "Mon QCM.gift",
    );
    expect(fileNameFromUrl("https://exemple.fr/")).toBe("fichier.qcm");
    expect(fileNameFromUrl("pas une adresse")).toBe("fichier.qcm");
  });

  it("traduit les erreurs de la commande Rust", () => {
    expect(remoteError("status:404")).toMatchObject({
      code: "status",
      status: 404,
    });
    expect(remoteError("local_only").code).toBe("local_only");
    expect(remoteError("too_big").code).toBe("too_big");
    expect(remoteError(new Error("inattendu"))).toBeInstanceOf(RemoteError);
    expect(remoteError("autre chose").code).toBe("network");
  });
});
