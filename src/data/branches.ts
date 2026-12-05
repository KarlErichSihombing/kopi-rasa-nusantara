export type Branch = {
  slug: string;
  city: string;
  name: string;
  manager: string;
  tables: number;
};

export const branches: Branch[] = [
  { slug: "malang", city: "Malang", name: "Cabang Malang", manager: "Nadya Salsabila", tables: 8 },
  { slug: "surabaya", city: "Surabaya", name: "Cabang Surabaya", manager: "Andi Prakoso", tables: 10 },
  { slug: "batu", city: "Batu", name: "Cabang Batu", manager: "Dwi Lestari", tables: 6 },
];

export const getBranch = (slug: string) => branches.find((b) => b.slug === slug);