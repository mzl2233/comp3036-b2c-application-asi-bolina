import { AppLayout } from "@/components/Layout/AppLayout";
import { mockProducts } from "@/data/mockProducts";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(value);
}

const totalStock = mockProducts.reduce((sum, product) => sum + product.stock, 0);
const totalValue = mockProducts.reduce(
  (sum, product) => sum + product.stock * product.price,
  0,
);
const lowStockProducts = mockProducts.filter((product) => product.stock <= 15);

export default function InventoryPage() {
  return (
    <AppLayout>
      <section className="space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-secondary">
            Inventory dashboard
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            View Inventory
          </h1>
          <p className="max-w-3xl text-sm text-secondary">
            Review current stock levels, retail value, and items that need attention before accepting new orders.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--ring)] bg-[var(--surface)] p-5">
            <p className="text-sm text-secondary">Products tracked</p>
            <p className="mt-2 text-3xl font-semibold text-primary">{mockProducts.length}</p>
          </div>
          <div className="rounded-2xl border border-[var(--ring)] bg-[var(--surface)] p-5">
            <p className="text-sm text-secondary">Units in stock</p>
            <p className="mt-2 text-3xl font-semibold text-primary">{totalStock}</p>
          </div>
          <div className="rounded-2xl border border-[var(--ring)] bg-[var(--surface)] p-5">
            <p className="text-sm text-secondary">Inventory value</p>
            <p className="mt-2 text-3xl font-semibold text-primary">{formatCurrency(totalValue)}</p>
          </div>
        </div>

        {lowStockProducts.length > 0 ? (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-100">
            <p className="font-semibold">Low stock alert</p>
            <p className="mt-1 text-sm">
              {lowStockProducts.map((product) => product.name).join(", ")} {lowStockProducts.length === 1 ? "has" : "have"} 15 or fewer units remaining.
            </p>
          </div>
        ) : null}

        <div className="overflow-hidden rounded-2xl border border-[var(--ring)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--ring)] text-left text-sm">
              <thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-[0.18em] text-secondary">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Product</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Category</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Unit price</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Stock</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ring)]">
                {mockProducts.map((product) => {
                  const isLowStock = product.stock <= 15;

                  return (
                    <tr key={product.id}>
                      <td className="px-5 py-4 font-medium text-primary">{product.name}</td>
                      <td className="px-5 py-4 text-secondary">{product.category}</td>
                      <td className="px-5 py-4 text-secondary">{formatCurrency(product.price)}</td>
                      <td className="px-5 py-4 text-secondary">{product.stock}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isLowStock
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-100"
                              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-100"
                          }`}
                        >
                          {isLowStock ? "Low stock" : "In stock"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
