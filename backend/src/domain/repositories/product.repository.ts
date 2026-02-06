import { Product } from '../entities/product.entity';

export interface IProductRepository {
    create(product: Product): Promise<Product>;
    findAll(): Promise<Product[]>;
    findById(id: string): Promise<Product | null>;
    findByCategory(category: string): Promise<Product[]>;
    update(id: string, product: Partial<Product>): Promise<Product>;
}
