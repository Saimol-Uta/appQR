export interface CatalogItem {
  id: number;
  code: string;
  name: string;
  description?: string;
  active: boolean;
}

export interface Channel extends CatalogItem {}
export interface CaseType extends CatalogItem {}
export interface CaseStatus extends CatalogItem {}
export interface Priority extends CatalogItem {}
export interface Area extends CatalogItem {}
export interface ComplaintReason extends CatalogItem {}