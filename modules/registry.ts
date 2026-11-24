import contract from "../module-registry.json";

export type ModuleDescriptor = {
  id: string;
  prefix: string;
  ready: boolean;
  legacy_prefixes: string[];
};

export const MODULES = contract.modules as ModuleDescriptor[];

export function moduleById(id: string): ModuleDescriptor | undefined {
  return MODULES.find((item) => item.id === id);
}
