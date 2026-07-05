export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectAssetGroup = {
  title: string;
  images: ProjectImage[];
};

export type ProjectCategory = "UXUI" | "BRAND_IDENTITY_GRAPHIC" | "EXPERIMENTAL";

export type ProjectCategoryOption = {
  value: ProjectCategory;
  label: string;
};

export type ProjectDetailSection = {
  title: string;
  body?: string;
  images?: ProjectImage[];
};

export type ProjectCaseStudy = {
  statement?: string;
  intro?: string;
  productType?: string[];
  capabilities?: string[];
  designAwards?: string[];
  background?: ProjectDetailSection;
  challenge?: ProjectDetailSection;
  approach?: ProjectDetailSection;
  solution?: ProjectDetailSection;
  outcome?: ProjectDetailSection;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  category: ProjectCategory;
  featured?: boolean;
  folder?: string;
  coverImage?: ProjectImage;
  heroImage?: ProjectImage;
  assetGroups?: ProjectAssetGroup[];
  caseStudy?: ProjectCaseStudy;
};
