export interface Customer {
    id: string;
    name: string;
    email: string;
    city: string;
    createdAt: string;
}

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    createdAt: string;
}

export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    quantity: number;
    unitPrice: number;
    product?: Product;
}

export interface Order {
    id: string;
    orderDate: string;
    totalAmount: number;
    customerId: string;
    customer?: Customer;
    orderItems?: OrderItem[];
}

export interface OrderDetailReport {
    customer_name: string;
    product_name: string;
    quantity: number;
    total_price: number;
}

export interface ProductQuantityReport {
    name: string;
    total_quantity_sold: number;
}

export interface RevenueCategoryReport {
    category: string;
    total_revenue: number;
}

export interface TopCustomerReport {
    name: string;
    total_spent: number;
}

export type Tab = 'customers' | 'products' | 'orders' | 'reports';
