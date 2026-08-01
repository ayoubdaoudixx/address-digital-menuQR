export type Lang = 'nl' | 'en';

/** [name, description, price, tag?, unit?] — mirrors the source design's tuple shape. */
export type MenuItemTuple =
  | [string, string, string]
  | [string, string, string, string]
  | [string, string, string, string, string];

export interface MenuGroup {
  label: string;
  items: MenuItemTuple[];
}

export interface Category {
  id: string;
  tr: string;
  nl: string;
  img: string;
  ghost: string;
  note?: string;
  groups: MenuGroup[];
}

export interface SelectionEntry {
  q: number;
  n: string;
  p: string;
  catLabel: string;
}

export type Selection = Record<string, SelectionEntry>;
