export type ItemType = {
  id: number;
  category: number;
  title: string;
  price: number;
  images: string[];
};

export type ItemsType = {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: ItemType[];
  offset: number;
};

export type TopSalesType = ItemType[];

export type CategoryType = {
  id: number;
  title: string;
};

export type CategoriesType = {
  data: CategoryType[];
  status: string;
  categoryId: number;
};

export type ItemDetailsType = {
  id: number;
  category: number;
  title: string;
  images: string[];
  sku: string;
  manufacturer: string;
  color: string;
  material: string;
  reason: string;
  season: string;
  heelSize: string;
  price: number;
  oldPrice: number;
  sizes: { size: string; available: boolean }[];
};
