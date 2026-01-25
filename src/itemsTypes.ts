export type ItemType = {
  id: number;
  category: number;
  title: string;
  price: number;
  images: string[]
};

export type ItemsType = ItemType[];

export type TopSalesType = ItemType[];

export type CategoriesType = {
    id: number;
    title: string
}[]