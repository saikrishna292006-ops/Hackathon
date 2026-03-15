import { useState } from "react";
import { useCart, Order, OrderStatus } from "@/context/CartContext";
import {
  LayoutDashboard, ShoppingCart, BarChart3, Mic, UtensilsCrossed,
  TrendingUp, Package, DollarSign, Activity, ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

type Tab = "overview" | "orders" | "analytics" | "voice" | "menu";

const navItems: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "voice", label: "Voice Usage", icon: Mic },
  { id: "menu", label: "Menu", icon: UtensilsCrossed },
];

const statusColors: Record<OrderStatus, string> = {
  placed: "bg-warning/15 text-warning",
  preparing: "bg-primary/15 text-primary",
  out_for_delivery: "bg-accent text-accent-foreground",
  delivered: "bg-success/15 text-success",
};

// Mock chart data
const orderTrends = [
  { day: "Mon", orders: 45 }, { day: "Tue", orders: 52 }, { day: "Wed", orders: 38 },
  { day: "Thu", orders: 67 }, { day: "Fri", orders: 89 }, { day: "Sat", orders: 95 }, { day: "Sun", orders: 78 },
];
const popularItems = [
  { name: "Pepperoni Pizza", value: 234 },
  { name: "Cheeseburger", value: 189 },
  { name: "BBQ Wings", value: 267 },
  { name: "French Fries", value: 312 },
];
const pieColors = ["hsl(18,90%,50%)", "hsl(38,92%,50%)", "hsl(142,71%,45%)", "hsl(220,14%,60%)"];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const { orders } = useCart();

  const totalOrders = orders.length + 164; // mock baseline
  const activeOrders = orders.filter(o => o.status !== "delivered").length + 12;
  const voiceOrders = orders.filter(o => o.isVoiceOrder).length + 47;
  const voicePct = totalOrders > 0 ? Math.round((voiceOrders / totalOrders) * 100) : 0;
  const revenue = orders.reduce((s, o) => s + o.total, 0) + 4231.5;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex-shrink-0 hidden lg:flex flex-col">
        <div className="p-5 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-xs">AI</span>
            </div>
            <span className="font-bold text-sidebar-foreground">VAOM Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                activeTab === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="w-4.5 h-4.5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <Link to="/" className="flex items-center gap-2 text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-card border-t border-border flex">
        {navItems.slice(0, 4).map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex-1 flex flex-col items-center py-2 text-xs transition-colors",
              activeTab === item.id ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className="w-5 h-5 mb-0.5" />
            {item.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
          {/* Mobile header */}
          <div className="lg:hidden flex items-center justify-between">
            <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
            <Link to="/" className="text-sm text-muted-foreground">Store</Link>
          </div>

          {/* KPI Cards */}
          {(activeTab === "overview" || activeTab === "analytics") && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Orders", value: totalOrders, icon: Package, change: "+12%" },
                { label: "Active Orders", value: activeOrders, icon: Activity, change: "+3" },
                { label: "Voice Orders", value: `${voicePct}%`, icon: Mic, change: "+8%" },
                { label: "Revenue", value: `$${revenue.toFixed(0)}`, icon: DollarSign, change: "+18%" },
              ].map(kpi => (
                <div key={kpi.label} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{kpi.label}</span>
                    <kpi.icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold text-card-foreground">{kpi.value}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-success" />
                    <span className="text-xs text-success">{kpi.change}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Charts */}
          {(activeTab === "overview" || activeTab === "analytics") && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-semibold text-card-foreground mb-4">Order Trends</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={orderTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                      labelStyle={{ color: "hsl(var(--foreground))" }}
                    />
                    <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-semibold text-card-foreground mb-4">Popular Items</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={popularItems} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={4} dataKey="value">
                      {popularItems.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-3 mt-2 justify-center">
                  {popularItems.map((item, i) => (
                    <div key={item.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: pieColors[i] }} />
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Orders table */}
          {(activeTab === "overview" || activeTab === "orders") && (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-5 border-b border-border">
                <h3 className="font-semibold text-card-foreground">Recent Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Order ID</th>
                      <th className="px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Items</th>
                      <th className="px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Total</th>
                      <th className="px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                      <th className="px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(orders.length > 0 ? orders : mockOrders).map(order => (
                      <tr key={order.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                        <td className="px-5 py-4 text-sm font-medium text-card-foreground">{order.id}</td>
                        <td className="px-5 py-4 text-sm text-muted-foreground">
                          {order.items.map(i => `${i.quantity}x ${i.item.name}`).join(", ")}
                        </td>
                        <td className="px-5 py-4 text-sm font-medium text-card-foreground">${order.total.toFixed(2)}</td>
                        <td className="px-5 py-4">
                          <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", statusColors[order.status])}>
                            {order.status.replace(/_/g, " ")}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {order.isVoiceOrder ? (
                            <span className="flex items-center gap-1 text-xs text-primary"><Mic className="w-3 h-3" /> Voice</span>
                          ) : (
                            <span className="text-xs text-muted-foreground">Manual</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Voice Usage Tab */}
          {activeTab === "voice" && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-card-foreground mb-4">Voice Command Analytics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-secondary/50 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-primary">{voiceOrders}</p>
                    <p className="text-sm text-muted-foreground mt-1">Voice Orders</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-card-foreground">{voicePct}%</p>
                    <p className="text-sm text-muted-foreground mt-1">Adoption Rate</p>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4 text-center">
                    <p className="text-3xl font-bold text-success">92%</p>
                    <p className="text-sm text-muted-foreground mt-1">Recognition Accuracy</p>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold text-card-foreground mb-3">Top Voice Commands</h3>
                <div className="space-y-2">
                  {[
                    { cmd: '"Order 2 burgers"', count: 89 },
                    { cmd: '"Add fries to my order"', count: 67 },
                    { cmd: '"Track my delivery"', count: 54 },
                    { cmd: '"Place my order"', count: 45 },
                    { cmd: '"Cancel last order"', count: 12 },
                  ].map(v => (
                    <div key={v.cmd} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <span className="text-sm text-card-foreground font-mono">{v.cmd}</span>
                      <span className="text-sm text-muted-foreground">{v.count} uses</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Menu Tab */}
          {activeTab === "menu" && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-card-foreground mb-4">Menu Management</h3>
              <p className="text-sm text-muted-foreground mb-4">Current menu items and their performance.</p>
              <div className="space-y-3">
                {menuItemsForAdmin.map(item => (
                  <div key={item.name} className="flex items-center gap-4 p-3 bg-secondary/30 rounded-lg">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-card-foreground">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-card-foreground">${item.price.toFixed(2)}</span>
                    <span className="text-xs text-muted-foreground">{item.orders} orders</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// Import for menu tab
import { menuItems } from "@/data/menu";
const menuItemsForAdmin = menuItems.map(m => ({ ...m, orders: Math.floor(Math.random() * 200) + 50 }));

// Mock orders for empty state
const mockOrders: Order[] = [
  { id: "ORD-A1B2C", items: [{ item: menuItems[0], quantity: 2 }, { item: menuItems[2], quantity: 1 }], total: 34.97, status: "preparing", createdAt: new Date(), isVoiceOrder: true },
  { id: "ORD-D3E4F", items: [{ item: menuItems[1], quantity: 1 }], total: 12.49, status: "out_for_delivery", createdAt: new Date(), isVoiceOrder: false },
  { id: "ORD-G5H6I", items: [{ item: menuItems[5], quantity: 3 }], total: 35.97, status: "delivered", createdAt: new Date(), isVoiceOrder: true },
];
