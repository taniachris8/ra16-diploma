export type ItemType = {
  id: number;
  category: number;
  title: string;
  price: number;
  images: string[]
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