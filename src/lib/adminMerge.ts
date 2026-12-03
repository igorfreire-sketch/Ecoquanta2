// Uniao por chave de itens de lista do admin (cargos, alocacoes, disciplineSettings).
// Local vence por item; item remoto ausente no local permanece, exceto se foi apagado localmente.
export function mergeItemsByKey<T>(
  local: readonly T[],
  remote: readonly T[],
  keyOf: (item: T) => string,
  deletedKeys: ReadonlySet<string> = new Set(),
): T[] {
  const localKeys = new Set(local.map(keyOf));
  return [
    ...local,
    ...remote.filter((item) => !localKeys.has(keyOf(item)) && !deletedKeys.has(keyOf(item))),
  ];
}
