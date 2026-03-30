type Id = number | string;

export type BaseTreeItem = {
  id: Id;
  parent: Id | null;
  label: string;
};

export class TreeStore<T extends BaseTreeItem> {
  private items: T[] = [];
  private index = new Map<Id, T>();
  private childrenMap = new Map<Id | null, T[]>();

  constructor(items: T[]) {
    this.items = [...items];

    for (const item of items) {
      this.addToIndex(item);
    }
  }

  private addToIndex(item: T) {
    if (this.index.has(item.id)) {
      throw new Error(`Duplicate id: ${String(item.id)}`);
    }

    this.index.set(item.id, item);

    if (!this.childrenMap.has(item.parent)) {
      this.childrenMap.set(item.parent, []);
    }

    this.childrenMap.get(item.parent)?.push(item);
  }

  private removeFromParent(item: T) {
    const siblings = this.childrenMap.get(item.parent);
    if (!siblings) return;

    this.childrenMap.set(
      item.parent,
      siblings.filter(i => i.id !== item.id)
    );
  }

  getAll(): T[] {
    return this.items;
  }

  getItem(id: Id): T | undefined {
    return this.index.get(id);
  }

  getChildren(id: Id): T[] {
    return this.childrenMap.get(id) || [];
  }

  getAllChildren(id: Id): T[] {
    const result: T[] = [];
    const stack = [...this.getChildren(id)];

    while (stack.length > 0) {
      const node = stack.pop()!;
      result.push(node);

      const children = this.getChildren(node.id);
      if (children.length > 0) {
        stack.push(...children);
      }
    }

    return result;
  }

  getAllParents(id: Id): T[] {
    const result: T[] = [];
    let current = this.getItem(id);

    while (current) {
      result.push(current);
      current =
        current.parent !== null
          ? this.getItem(current.parent)
          : undefined;
    }

    return result;
  }

  addItem(item: T): void {
    if (this.index.has(item.id)) {
      throw new Error(`Duplicate id: ${String(item.id)}`);
    }

    this.items.push(item);
    this.addToIndex(item);
  }

  updateItem(updatedItem: T): void {
    const oldItem = this.index.get(updatedItem.id);
    if (!oldItem) return;

    if (oldItem.parent !== updatedItem.parent) {
      this.removeFromParent(oldItem);

      if (!this.childrenMap.has(updatedItem.parent)) {
        this.childrenMap.set(updatedItem.parent, []);
      }

      this.childrenMap.get(updatedItem.parent)!.push(updatedItem);
    }

    this.index.set(updatedItem.id, updatedItem);

    const idx = this.items.findIndex(i => i.id === updatedItem.id);
    if (idx !== -1) {
      this.items[idx] = updatedItem;
    }
  }

  removeItem(id: Id): void {
    const root = this.getItem(id);
    if (!root) return;

    const toDelete = [root, ...this.getAllChildren(id)];

    for (const item of toDelete) {
      this.index.delete(item.id);

      this.removeFromParent(item);
      this.childrenMap.delete(item.id);
    }

    this.items = this.items.filter(item => this.index.has(item.id));
  }
}