import type{ Category } from './category'

export interface Resource {
  id: string;
  title: string;
  url: string|null;
  description: string|null;
  thumbnail_url: string|null;

  category_id: string;
  category?: Category;

  tags:string[];

  is_read: boolean;
  is_favorite: boolean;
  is_revisit: boolean

  last_opened_at: string|null;
  user_id: string;
  created_at: string;
}