import { useMemo, useState } from 'react';
import ProductTable from '../components/ProductTable';
import { useInventory } from '../context/InventoryContext';
import { formatCurrency } from '../utils/currency';

export default function ProductsPage() {
	const { products, loading, categories } = useInventory();
	const [searchTerm, setSearchTerm] = useState('');
	const [categoryFilter, setCategoryFilter] = useState('All');

	const filteredProducts = useMemo(() => {
		return products.filter((product) => {
			const matchesName = product.name.toLowerCase().includes(searchTerm.toLowerCase());
			const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
			return matchesName && matchesCategory;
		});
	}, [products, searchTerm, categoryFilter]);

	const totalValue = filteredProducts.reduce(
		(sum, product) => sum + Number(product.price || 0) * Number(product.quantity || 0),
		0
	);

	return (
		<div className="page-stack">
			<div className="hero-card">
				<div>
					<h2>Product catalog</h2>
				</div>
				<div className="search-grid">
					<label className="field field-inline">
						<span>Search</span>
						<input
							value={searchTerm}
							onChange={(event) => setSearchTerm(event.target.value)}
							placeholder="Search products"
						/>
					</label>
					<label className="field field-inline">
						<span>Category</span>
						<select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
							<option value="All">All categories</option>
							{categories.map((category) => (
								<option key={category} value={category}>
									{category}
								</option>
							))}
						</select>
					</label>
				</div>
			</div>

			<div className="stats-grid stats-grid-compact">
				<div className="stat-card">
					<div className="stat-label">Products</div>
					<div className="stat-value">{loading ? '...' : filteredProducts.length}</div>
				</div>
				<div className="stat-card">
					<div className="stat-label">Catalog value</div>
					<div className="stat-value">{loading ? '...' : formatCurrency(totalValue)}</div>
				</div>
			</div>

			<ProductTable products={filteredProducts} loading={loading} showActions={false} />
		</div>
	);
}
