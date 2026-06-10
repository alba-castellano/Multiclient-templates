import artesanalConfig from "./artesanal";
import defaultConfig from "./default";

const clients = {
  default: defaultConfig,
  artesanal: artesanalConfig
};

export { defaultConfig };

export const clientSlugs = Object.keys(clients).filter((slug) => slug !== "default");

export function getClientConfig(slug) {
  return clients[slug] ?? null;
}
