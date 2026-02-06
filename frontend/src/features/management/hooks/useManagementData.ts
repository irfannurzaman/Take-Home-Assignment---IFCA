import { useState, useEffect, useCallback } from 'react';
import { CustomerService } from '../api/CustomerService';
import { ProductService } from '../api/ProductService';
import { OrderService } from '../api/OrderService';
import { ManagementService } from '../api/ManagementService';
import {
    Customer,
    Product,
    Order,
    OrderDetailReport,
    ProductQuantityReport,
    RevenueCategoryReport,
    TopCustomerReport,
    Tab
} from '../types/management.types';

import { useDebounce } from '../../../shared/hooks/useDebounce';

export const useManagementData = (activeTab: Tab) => {
    // Data states
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);

    // Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [cityFilter, setCityFilter] = useState('');
    const debouncedSearch = useDebounce(searchQuery, 300);

    // Derived Data
    const uniqueCities = Array.from(new Set(customers.map(c => c.city))).sort();

    // Report states
    const [orderDetails, setOrderDetails] = useState<OrderDetailReport[]>([]);
    const [productSales, setProductSales] = useState<ProductQuantityReport[]>([]);
    const [categoryRevenue, setCategoryRevenue] = useState<RevenueCategoryReport[]>([]);
    const [topCustomers, setTopCustomers] = useState<TopCustomerReport[]>([]);

    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            if (activeTab === 'customers') {
                const data = await CustomerService.getCustomers({
                    city: cityFilter,
                    search: debouncedSearch
                });
                setCustomers(data);
            } else if (activeTab === 'products') {
                const data = await ProductService.getProducts();
                setProducts(data);
            } else if (activeTab === 'orders') {
                const data = await OrderService.getOrders();
                setOrders(data);
            } else if (activeTab === 'reports') {
                const [details, sales, revenue, top] = await Promise.all([
                    OrderService.getOrderDetails(),
                    OrderService.getTotalQuantitySold(),
                    OrderService.getRevenueByCategory(),
                    OrderService.getTopCustomers()
                ]);
                setOrderDetails(details);
                setProductSales(sales);
                setCategoryRevenue(revenue);
                setTopCustomers(top);
            }
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setIsLoading(false);
        }
    }, [activeTab, cityFilter, debouncedSearch]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const showSuccess = (message: string) => {
        setSuccessMessage(message);
    };

    const addCustomer = async (data: { name: string; email: string; city: string }) => {
        setIsSubmitting(true);
        try {
            await CustomerService.createCustomer(data);
            showSuccess('Customer added successfully');
            fetchData();
            return true;
        } catch (error) {
            console.error('Failed to add customer', error);
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const addProduct = async (data: { name: string; category: string; price: number }) => {
        setIsSubmitting(true);
        try {
            await ProductService.createProduct(data);
            showSuccess('Product added successfully');
            fetchData();
            return true;
        } catch (error) {
            console.error('Failed to add product', error);
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const addOrder = async (data: { customerId: string; productId: string; quantity: number }) => {
        setIsSubmitting(true);
        try {
            await OrderService.createOrder({
                customerId: data.customerId,
                items: [{ productId: data.productId, quantity: data.quantity }]
            });
            showSuccess('Order added successfully');
            fetchData();
            return true;
        } catch (error) {
            console.error('Failed to add order', error);
            return false;
        } finally {
            setIsSubmitting(false);
        }
    };

    const seedData = async () => {
        if (!confirm('This will populate the database with demo data. Continue?')) return;
        setIsLoading(true);
        try {
            await ManagementService.seedData();
            fetchData();
        } catch (error) {
            console.error('Failed to seed data', error);
        } finally {
            setIsLoading(false);
        }
    };

    const prepareOrderModal = async () => {
        // Ensure we have customers and products for the select inputs
        const [cData, pData] = await Promise.all([
            CustomerService.getCustomers(),
            ProductService.getProducts()
        ]);
        setCustomers(cData);
        setProducts(pData);
    };

    return {
        // Data
        customers,
        // rawCustomers removed as it's no longer distinct from customers
        uniqueCities,
        products,
        orders,
        reports: {
            orderDetails,
            productSales,
            categoryRevenue,
            topCustomers
        },

        // Filter Controls
        searchQuery,
        setSearchQuery,
        cityFilter,
        setCityFilter,

        // Status
        isLoading,
        isSubmitting,
        successMessage,
        setSuccessMessage,

        // Actions
        actions: {
            addCustomer,
            addProduct,
            addOrder,
            seedData,
            prepareOrderModal,
            refresh: fetchData
        }
    };
};
