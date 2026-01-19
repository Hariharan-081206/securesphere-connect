import crypto from "crypto";

export function generateComplaintHash(source) {
  const data = {
    crimeType: source.crimeType,
    description: source.description,
    severity: source.severity,
    evidenceCID: source.evidenceCID || "",
  };

  return crypto
    .createHash("sha256")
    .update(JSON.stringify(data))
    .digest("hex");
}