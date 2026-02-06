import { useState } from 'react';
import {
    Users,
    Package,
    BarChart3,
    Plus,
    TrendingUp,
    List,
    LogOut
} from 'lucide-react';
import { Button } from '../../../shared/components/Button';

import { AuthService } from '../../auth/api/AuthService';
import { useManagementData } from '../hooks/useManagementData';
import { TextInput } from '../../../shared/components/TextInput';
import { SelectInput } from '../../../shared/components/SelectInput';
import { Table } from '../../../shared/components/Table/Table';
import { Message } from '../../../shared/components/Message';
import { StatCard } from '../components/StatCard/StatCard';
import { TabNav, TabItem } from '../components/TabNav/TabNav';
import { CustomerForm } from '../components/forms/CustomerForm';
import { ProductForm } from '../components/forms/ProductForm';
import { OrderForm } from '../components/forms/OrderForm';
import { Tab } from '../types/management.types';
import styles from './ManagementPage.module.scss';




const TABS: TabItem<Tab>[] = [
    { id: 'reports', label: 'Insights', icon: TrendingUp },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: List },
];

export const ManagementPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('reports');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const {
        customers,
        products,
        orders,
        reports,
        uniqueCities,
        searchQuery,
        setSearchQuery,
        cityFilter,
        setCityFilter,
        isLoading,
        isSubmitting,
        successMessage,
        setSuccessMessage,
        actions
    } = useManagementData(activeTab);

    // Destructure reports
    const { orderDetails, productSales, categoryRevenue, topCustomers } = reports;

    const handleAddCustomer = async (data: { name: string; email: string; city: string }) => {
        const success = await actions.addCustomer(data);
        if (success) setIsModalOpen(false);
    };

    const handleAddProduct = async (data: { name: string; category: string; price: number }) => {
        const success = await actions.addProduct(data);
        if (success) setIsModalOpen(false);
    };

    const handleAddOrder = async (data: { customerId: string; productId: string; quantity: number }) => {
        const success = await actions.addOrder(data);
        if (success) setIsModalOpen(false);
    };

    const openModal = async () => {
        if (activeTab === 'orders') {
            await actions.prepareOrderModal();
        }
        setIsModalOpen(true);
    };

    const handleLogout = () => {
        AuthService.logout();
    };

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.titleSection}>
                    <h1>Management Dashboard</h1>
                </div>
                <div className={styles.actions}>
                    <Button variant="outline" onClick={handleLogout} LeftIcon={LogOut}>
                        Logout
                    </Button>
                </div>
            </header>

            <TabNav
                tabs={TABS}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            <div className={styles.toolbar}>
                {successMessage && (
                    <Message
                        type="success"
                        text={successMessage}
                        onClose={() => setSuccessMessage(null)}
                        duration={3000}
                    />
                )}
                {(activeTab === 'customers' || activeTab === 'products' || activeTab === 'orders') && (
                    <div className={styles.actionButtons}>
                        <Button
                            variant="primary"
                            LeftIcon={Plus}
                            onClick={openModal}
                        >
                            Add {activeTab === 'customers' ? 'Customer' : activeTab === 'products' ? 'Product' : 'Order'}
                        </Button>
                        <Button variant="outline" onClick={actions.seedData} disabled={isLoading}>
                            <TrendingUp size={18} />
                            <span>Seed Demo Data</span>
                        </Button>
                    </div>
                )}
            </div>

            <main className={styles.content}>
                {/* Filters Section for Customers */}
                {(activeTab === 'customers') && (
                    <div className={styles.filterSection} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '200px' }}>
                            <TextInput
                                label=""
                                placeholder="Search by name or email..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div style={{ width: '200px' }}>
                            <SelectInput
                                label=""
                                value={cityFilter}
                                onChange={(e) => setCityFilter(e.target.value)}
                                options={[
                                    { value: '', label: 'All Cities' },
                                    ...uniqueCities.map(city => ({ value: city, label: city }))
                                ]}
                            />
                        </div>
                    </div>
                )}

                {isLoading ? (
                    <div className={styles.empty}>
                        <div className={styles.loader}></div>
                        <p>Gathering intelligence...</p>
                    </div>
                ) : (
                    <>
                        {activeTab === 'reports' && (
                            <>
                                <div className={styles.statsSummary}>
                                    <StatCard
                                        icon={BarChart3}
                                        label="Total Revenue"
                                        value={`$${categoryRevenue.reduce((acc, curr) => acc + Number(curr.total_revenue), 0).toLocaleString()}`}
                                    />
                                    <StatCard
                                        icon={List} // Changed to List for orders, previously ShoppingCart
                                        label="Total Orders"
                                        value={orderDetails.length}
                                    />
                                    <StatCard
                                        icon={Users}
                                        label="Active Clients"
                                        value={new Set(orderDetails.map(o => o.customer_name)).size}
                                    />
                                    <StatCard
                                        icon={Plus}
                                        label="Demo Action"
                                        value="Seed All Data"
                                        onClick={actions.seedData}
                                        valueStyle={{ fontSize: '1rem', color: '#0d3c73' }}
                                    />
                                </div>

                                <div className={styles.reportGrid}>
                                    {/* Revenue by Category */}
                                    <div className={styles.reportCard}>
                                        <h3><BarChart3 size={20} /> Revenue Dynamics</h3>
                                        <div className={styles.barChart}>
                                            {categoryRevenue.map((r, i) => {
                                                const rev = Number(r.total_revenue);
                                                const maxRev = Math.max(...categoryRevenue.map(cr => Number(cr.total_revenue)));
                                                return (
                                                    <div key={i} className={styles.barItem}>
                                                        <div className={styles.barLabel}>
                                                            <span>{r.category}</span>
                                                            <span>${rev.toLocaleString()}</span>
                                                        </div>
                                                        <div className={styles.barTrack}>
                                                            <div className={styles.barFill} style={{ width: `${maxRev > 0 ? (rev / maxRev) * 100 : 0}%` }}></div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Top Customers */}
                                    <div className={styles.reportCard}>
                                        <h3><BarChart3 size={20} /> elite Clients</h3>
                                        <Table
                                            variant="simple"
                                            data={topCustomers}
                                            keyExtractor={(r) => r.name}
                                            columns={[
                                                { header: 'Client Name', render: (r) => <strong>{r.name}</strong> },
                                                { header: 'LTV', render: (r) => `$${r.total_spent.toLocaleString()}` }
                                            ]}
                                        />
                                    </div>

                                    {/* Product Sales Quantity */}
                                    <div className={styles.reportCard}>
                                        <h3><Package size={20} /> Performance</h3>
                                        <Table
                                            variant="simple"
                                            data={productSales}
                                            keyExtractor={(r) => r.name}
                                            columns={[
                                                { header: 'Product', render: (r) => <strong>{r.name}</strong> },
                                                { header: 'Qty Sold', render: (r) => `${r.total_quantity_sold} units` }
                                            ]}
                                        />
                                    </div>

                                    {/* Order Details - Full Width */}
                                    <div className={`${styles.reportCard} ${styles.fullWidth}`}>
                                        <h3><List size={20} /> Operation Log</h3>
                                        <Table
                                            variant="simple"
                                            data={orderDetails}
                                            keyExtractor={(r) => r.customer_name + r.product_name + Math.random()}
                                            columns={[
                                                { header: 'Client', accessor: 'customer_name' },
                                                { header: 'Acquired Product', render: (r) => <strong>{r.product_name}</strong> },
                                                { header: 'Volume', accessor: 'quantity' },
                                                { header: 'Transaction Value', render: (r) => `$${r.total_price.toLocaleString()}` }
                                            ]}
                                            emptyMessage="No operations recorded yet"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'customers' && (
                            <div className={styles.listView}>
                                <Table
                                    data={customers}
                                    keyExtractor={(c) => c.id}
                                    emptyMessage="Empty registry"
                                    columns={[
                                        { header: 'Identity', render: (c) => <strong>{c.name}</strong> },
                                        { header: 'Communication', accessor: 'email' },
                                        { header: 'Location', accessor: 'city' }
                                    ]}
                                />
                            </div>
                        )}

                        {activeTab === 'products' && (
                            <div className={styles.listView}>
                                <Table
                                    data={products}
                                    keyExtractor={(p) => p.id}
                                    emptyMessage="No assets registered"
                                    columns={[
                                        { header: 'Asset Name', render: (p) => <strong>{p.name}</strong> },
                                        { header: 'Classification', accessor: 'category' },
                                        { header: 'Valuation', render: (p) => `$${p.price.toFixed(2)}` }
                                    ]}
                                />
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className={styles.listView}>
                                <Table
                                    data={orders}
                                    keyExtractor={(o) => o.id}
                                    emptyMessage="No transactions recorded"
                                    columns={[
                                        { header: 'Operation Reference', render: (o) => <code>#{o.id.slice(0, 8).toUpperCase()}</code> },
                                        { header: 'Date', render: (o) => new Date(o.orderDate).toLocaleDateString() },
                                        { header: 'Total Asset Value', render: (o) => <strong>${o.totalAmount.toLocaleString()}</strong> }
                                    ]}
                                />
                            </div>
                        )}
                    </>
                )}
            </main>
            {/* Add Modal */}
            {
                isModalOpen && (
                    <div className={styles.modalOverlay}>
                        <div className={styles.modal}>
                            {activeTab === 'customers' && (
                                <CustomerForm
                                    onSubmit={handleAddCustomer}
                                    onCancel={() => setIsModalOpen(false)}
                                    isSubmitting={isSubmitting}
                                />
                            )}
                            {activeTab === 'products' && (
                                <ProductForm
                                    onSubmit={handleAddProduct}
                                    onCancel={() => setIsModalOpen(false)}
                                    isSubmitting={isSubmitting}
                                />
                            )}
                            {activeTab === 'orders' && (
                                <OrderForm
                                    customers={customers}
                                    products={products}
                                    onSubmit={handleAddOrder}
                                    onCancel={() => setIsModalOpen(false)}
                                    isSubmitting={isSubmitting}
                                />
                            )}
                        </div>
                    </div>
                )
            }
        </div >
    );
};
