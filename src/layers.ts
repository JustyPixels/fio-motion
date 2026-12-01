import type { Layer } from './model';

export function psdLayersForImport(layers: Layer[]): Layer[] {
  const result: Layer[] = [];
  function visit(parentId?: string) {
    const siblings = layers.filter(layer => layer.parentId === parentId).reverse();
    for (const layer of siblings) { result.push(layer); visit(layer.id); }
  }
  visit();
  return result;
}

export function flattenLayers(layers: Layer[], filter = ''): Layer[] {
  const byId = new Map(layers.map(layer => [layer.id, layer]));
  const query = filter.trim().toLowerCase();
  const included = new Set<string>();
  if (query) for (const layer of layers) {
    if (!layer.name.toLowerCase().includes(query)) continue;
    included.add(layer.id);
    let parent = byId.get(layer.parentId ?? '');
    while (parent) { included.add(parent.id); parent = byId.get(parent.parentId ?? ''); }
  }
  const result: Layer[] = [], visited = new Set<string>();
  function visit(parentId: string | undefined) {
    for (const layer of layers.filter(candidate => candidate.parentId === parentId)) {
      if (visited.has(layer.id) || query && !included.has(layer.id)) continue;
      visited.add(layer.id); result.push(layer);
      if (!layer.collapsed || query) visit(layer.id);
    }
  }
  visit(undefined);
  for (const layer of layers) if (layer.parentId && !byId.has(layer.parentId) && !visited.has(layer.id) && (!query || included.has(layer.id))) {
    visited.add(layer.id); result.push(layer);
  }
  return result;
}

export function moveLayer(layers: Layer[], sourceId: string, targetId: string): Layer[] | undefined {
  if (sourceId === targetId) return layers;
  const byId = new Map(layers.map(layer => [layer.id, layer]));
  const source = byId.get(sourceId), target = byId.get(targetId);
  if (!source || !target) return undefined;
  const parentId = target.kind === 'group' ? target.id : target.parentId;
  let ancestor = parentId && byId.get(parentId);
  while (ancestor) { if (ancestor.id === sourceId) return undefined; ancestor = ancestor.parentId && byId.get(ancestor.parentId); }
  const movingIds = new Set([sourceId]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const layer of layers) if (layer.parentId && movingIds.has(layer.parentId) && !movingIds.has(layer.id)) { movingIds.add(layer.id); changed = true; }
  }
  const moving = layers.filter(layer => movingIds.has(layer.id)).map(layer => layer.id === sourceId ? { ...layer, parentId } : layer);
  const remaining = layers.filter(layer => !movingIds.has(layer.id));
  const targetIndex = remaining.findIndex(layer => layer.id === targetId);
  if (targetIndex < 0) return undefined;
  remaining.splice(targetIndex + (target.kind === 'group' ? 1 : 0), 0, ...moving);
  return remaining;
}
