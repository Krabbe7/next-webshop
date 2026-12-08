const DEFAULT_DIR = "/images/games/";
const DEFAULT_EXTENSION = ".jpg";

// "/images/games/witcher3.jpg" -> "witcher3"
// "/images/games/logo.png"     -> "logo.png" (andre endelser bevares)
export function imageNameFromUrl(url: unknown): string {
  if (typeof url !== "string" || url === "") return "";

  const fileName = url.split("/").pop() ?? "";

  return fileName.toLowerCase().endsWith(DEFAULT_EXTENSION)
    ? fileName.slice(0, -DEFAULT_EXTENSION.length)
    : fileName;
}

// "GTA6" -> "<dir>GTA6.jpg", "logo.png" -> "<dir>logo.png"
export function imageUrlFromName(name: unknown, dir = DEFAULT_DIR): string {
  if (typeof name !== "string") return "";

  const fileName = name.trim().split("/").pop() ?? "";

  if (fileName === "") return "";

  const hasExtension = /\.[a-z0-9]+$/i.test(fileName);

  return `${dir}${fileName}${hasExtension ? "" : DEFAULT_EXTENSION}`;
}
