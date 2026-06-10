import React, { useState, useEffect } from "react";
import { useShop } from "../context/ShopContext";
import { Product, Order, Customer } from "../types";
import { 
  ShoppingBag, ClipboardList, PackagePlus, Users, Key, Save, Trash2, 
  Settings, PenSquare, Eye, Box, ToggleLeft, ToggleRight, DollarSign, ListFilter, AlertCircle
} from "lucide-react";

export const DashboardAdmin: React.FC = () => {
  const { 
    products, 
    orders, 
    currentUser, 
    updateOrderStatus, 
    deleteProduct, 
    saveProduct, 
    deleteCustomer, 
    updateAdminProfile,
    dbReset
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'customers' | 'profile'>('orders');
  
  // Customers stats loading
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(false);

  // Products add/edit states
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  
  // Product Form states
  const [pName, setPName] = useState("");
  const [pCategory, setPCategory] = useState("Gadgets");
  const [pPrice, setPPrice] = useState("");
  const [pImage, setPImage] = useState("");
  const [pDescription, setPDescription] = useState("");
  const [pDetails, setPDetails] = useState("");
  const [pInStock, setPInStock] = useState(true);
  const [pSpecs, setPSpecs] = useState("");
  const [pFeatures, setPFeatures] = useState("");
  const [pFormError, setPFormError] = useState("");

  // Admin Profile Forms states
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const refreshCustomers = async () => {
    setLoadingCustomers(true);
    try {
      const res = await fetch("/api/customers");
      if (res.ok) {
        const data = await res.json();
        setCustomers(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingCustomers(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'customers') {
      refreshCustomers();
    }
  }, [activeTab, orders]);

  // Handle Admin Profile seed setup
  useEffect(() => {
    if (currentUser && currentUser.isAdmin) {
      setAdminName(currentUser.name || "");
      setAdminEmail(currentUser.email || "");
      setAdminPassword("");
    }
  }, [currentUser, activeTab]);

  const handleOpenProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setPName(product.name);
      setPCategory(product.category);
      setPPrice(product.price.toString());
      setPImage(product.image);
      setPDescription(product.description);
      setPDetails(product.details);
      setPSpecs(product.specifications.join("\n"));
      setPFeatures(product.keyFeatures.join("\n"));
      setPInStock(product.inStock);
    } else {
      setEditingProduct(null);
      setPName("");
      setPCategory("Gadgets");
      setPPrice("");
      setPImage("");
      setPDescription("");
      setPDetails("");
      setPSpecs("Material: Food-Grade Durable Poly\nCharging: MicroUSB input wire");
      setPFeatures("Frictionless ergonomic setup\nExtremely lightweight housing");
      setPInStock(true);
    }
    setPFormError("");
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPFormError("");

    if (!pName || !pPrice) {
      setPFormError("Name and Price are mandatory parameters.");
      return;
    }

    const priceNum = parseFloat(pPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      setPFormError("Specify a valid numerical product price.");
      return;
    }

    const specsArray = pSpecs.split("\n").filter(line => line.trim() !== "");
    const featuresArray = pFeatures.split("\n").filter(line => line.trim() !== "");

    const submission: Partial<Product> = {
      ...(editingProduct ? { id: editingProduct.id } : {}),
      name: pName,
      category: pCategory,
      price: priceNum,
      image: pImage || "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop",
      description: pDescription,
      details: pDetails || pDescription,
      inStock: pInStock,
      specifications: specsArray,
      keyFeatures: featuresArray
    };

    const success = await saveProduct(submission);
    if (success) {
      setIsProductModalOpen(false);
      setEditingProduct(null);
    } else {
      setPFormError("Could not update product assets registry on server.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Are you sure you want to delete this gadget from catalog?")) {
      await deleteProduct(id);
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (confirm("Warning: Purging this Customer will completely erase their account profile AND matching order history records. Do you wish to proceed?")) {
      const success = await deleteCustomer(id);
      if (success) {
        refreshCustomers();
      }
    }
  };

  const handleAdminProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess("");
    if (!adminName.trim() || !adminEmail.trim()) {
      alert("Name and email are required parameters.");
      return;
    }
    const success = await updateAdminProfile(adminName, adminEmail, adminPassword || undefined);
    if (success) {
      setProfileSuccess("Administrator credentials synced and saved successfully!");
      setAdminPassword("");
    } else {
      alert("Error saving profiles.");
    }
  };

  const togglePaymentStatus = async (order: Order) => {
    const nextPay = order.paymentStatus === 'paid' ? 'pending' : 'paid';
    await updateOrderStatus(order.id, order.orderStatus, nextPay);
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      await updateOrderStatus(orderId, status, order.paymentStatus);
    }
  };

  // Status Badge configurations
  const getPayStatusTag = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-emerald-100 text-emerald-800 border-emerald-250';
      default: return 'bg-rose-100 text-rose-800 border-rose-250';
    }
  };

  const calculateTotalSales = () => {
    return orders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.total, 0)
      .toFixed(2);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans text-left min-h-[80vh]">
      
      {/* Top Banner Administration space */}
      <div className="bg-[#0c1424]/90 border border-white/10 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl mb-10">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-extrabold flex items-center gap-1.5">
            <Settings className="h-4 w-4 animate-spin-slow" />
            <span>Root HQ Command Post</span>
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
            Platform Command Base
          </h1>
          <p className="text-xs text-slate-400 font-light max-w-2xl leading-relaxed">
            Review customer orders, maintain products database, inspect client spent profiles, or configure admin security credentials.
          </p>
        </div>

        {/* Global actions */}
        <div className="flex gap-2">
          <button
            onClick={async () => { if (confirm("Proceed to database reboot? All customized products and checkouts will revert to mock seed records.")) { await dbReset(); } }}
            className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-cyan-400 hover:bg-white/5 text-[10px] font-mono text-slate-400 hover:text-cyan-400 transition cursor-pointer"
          >
            🧪 Reset Database Mock
          </button>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-white/5 gap-1 overflow-x-auto flex-nowrap pb-1 mb-8">
        {[
          { id: 'orders', label: 'Client Orders', count: orders.length, icon: ClipboardList },
          { id: 'products', label: 'Gadget Catalog', count: products.length, icon: Box },
          { id: 'customers', label: 'Customer Profiles', count: null, icon: Users },
          { id: 'profile', label: 'Admin Security', count: null, icon: Key }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold uppercase transition cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-md shadow-indigo-550/10"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <tab.icon className="h-4 w-4 shrink-0" />
            <span>{tab.label}</span>
            {tab.count !== null && (
              <span className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Section Content frame */}
      <div className="space-y-6 text-white text-left">
        
        {activeTab === 'orders' && (
          /* Client Orders Dashboard subview */
          <div className="space-y-6 animate-fade-in text-left">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Financial metrics block */}
              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10">
                <span className="block text-[10px] font-mono uppercase text-indigo-300">Calculated gross invoices</span>
                <span className="block text-2xl font-bold tracking-tight text-cyan-400 font-mono mt-1">${calculateTotalSales()}</span>
                <span className="block text-[9px] text-slate-400 mt-1 leading-none">Sum of all Paid status completed trans</span>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10">
                <span className="block text-[10px] font-mono uppercase text-[#a5b4fc]">Pending fulfillment queue</span>
                <span className="block text-2xl font-bold tracking-tight text-yellow-405 font-mono mt-1">
                  {orders.filter(o => o.orderStatus === 'pending').length} Orders
                </span>
                <span className="block text-[9px] text-slate-400 mt-1 leading-none">Processing & sorting queue</span>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10">
                <span className="block text-[10px] font-mono uppercase text-[#a5b4fc]">Frictional Payment Ratio</span>
                <span className="block text-2xl font-bold tracking-tight text-indigo-400 font-mono mt-1">
                  {orders.filter(o => o.paymentMethod === 'sslcommerz').length} SSL Pay
                </span>
                <span className="block text-[9px] text-slate-400 mt-1 leading-none">Remaining order checkouts are COD</span>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="py-12 bg-white/[0.02] rounded-2xl text-center border border-white/10 font-mono text-xs text-slate-400">
                No orders registered in store database.
              </div>
            ) : (
              <div className="space-y-4 text-left">
                {orders.map(order => (
                  <div key={order.id} className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/15 overflow-hidden shadow-xs text-left">
                    
                    {/* Header Panel */}
                    <div className="bg-slate-900/60 px-5 py-4 border-b border-white/5 flex flex-wrap justify-between items-center gap-3">
                      <div className="space-y-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-black text-white">{order.id}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border bg-white/10 border-white/5 text-slate-300">
                            {order.paymentMethod.toUpperCase()}
                          </span>
                        </div>
                        <span className="block text-[10px] font-mono text-slate-400">Created: {new Date(order.createdAt).toLocaleString()}</span>
                      </div>

                      {/* Dropdown controls for delivery & toggling payment statuses */}
                      <div className="flex items-center gap-4.5 flex-wrap">
                        
                        {/* payment status toggle button */}
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase text-slate-400">Mark Payment:</span>
                          <button
                            onClick={() => togglePaymentStatus(order)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer shadow-xs ${order.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}
                          >
                            <span>{order.paymentStatus.toUpperCase()}</span>
                            {order.paymentStatus === 'paid' ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4 text-slate-400" />}
                          </button>
                        </div>

                        {/* order status dropdown */}
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase text-slate-400">Shipment Status:</span>
                          <select
                            value={order.orderStatus}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            className="bg-slate-905 bg-[#0c1424] border border-white/10 rounded-lg px-2.5 py-1 text-[10px] font-bold text-white focus:border-indigo-500 focus:outline-hidden cursor-pointer"
                          >
                            <option value="pending">Pending Admin Verification</option>
                            <option value="processing">Processing & Packaged</option>
                            <option value="shipped">Shipped Transit</option>
                            <option value="delivered">Delivered Completed</option>
                            <option value="cancelled">Cancelled Rejected</option>
                          </select>
                        </div>

                      </div>
                    </div>

                    {/* Customer + Items overview */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
                      
                      {/* Left: Client shipping address cards */}
                      <div className="md:col-span-4 space-y-3 border-b md:border-b-0 md:border-r border-white/5 pb-5 md:pb-0 md:pr-5 text-left">
                        <span className="block text-[9px] font-mono uppercase tracking-wider text-indigo-300">Recipient Registry</span>
                        <div className="space-y-1">
                          <span className="block text-xs font-bold text-white">{order.userName}</span>
                          <span className="block text-xs text-slate-400 font-mono">{order.userEmail}</span>
                          <span className="block text-xs text-slate-400 font-mono mt-1">{order.userPhone}</span>
                        </div>
                        <div className="pt-2 border-t border-white/5 leading-relaxed text-xs text-slate-300 font-light">
                          {order.address}
                        </div>
                      </div>

                      {/* Right: Products itemized list */}
                      <div className="md:col-span-8 space-y-4 text-left">
                        <span className="block text-[9px] font-mono uppercase tracking-wider text-indigo-300">Purchased Items list</span>
                        {order.items.map((item, id) => (
                          <div key={id} className="flex gap-4 items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-10 w-10 rounded-md object-cover border border-white/10"
                            />
                            <div className="flex-1 truncate text-left">
                              <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                              <p className="text-[10px] font-mono text-slate-400">Ref Code: {item.productId} | Quantity: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold font-mono text-cyan-400">${item.price.toFixed(2)}</span>
                          </div>
                        ))}

                        <div className="text-right border-t border-white/5 pt-2.5 flex justify-between items-center">
                          <span className="text-[10px] font-mono text-slate-400 uppercase">Invoice aggregates</span>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-slate-500 leading-none">Sub: ${order.subtotal.toFixed(2)} | Ship: ${order.shippingFee.toFixed(2)}</span>
                            <span className="text-sm font-black text-cyan-400 font-mono">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          /* Products Database management catalog */
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-extrabold text-white">Live Catalog Registry</h2>
              <button
                onClick={() => handleOpenProductModal()}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2.5 text-xs font-bold tracking-wider text-white hover:brightness-110 transition cursor-pointer"
              >
                <PackagePlus className="h-4 w-4" />
                <span>INCORPORATE NEW PRODUCT</span>
              </button>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {products.map(p => (
                <div key={p.id} className="md:col-span-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex gap-4 hover:border-white/20 transition">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 object-cover rounded-xl bg-slate-900 border border-white/10"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                    <div className="text-left">
                      <div className="flex items-center justify-between">
                        <span className="bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-[9px] font-mono font-medium tracking-wide text-indigo-300 uppercase">
                          {p.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenProductModal(p)}
                            title="Edit Product details"
                            className="text-slate-400 hover:text-cyan-400 transition p-1 cursor-pointer"
                          >
                            <PenSquare className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            title="Delete Product asset"
                            className="text-slate-400 hover:text-red-400 transition p-1 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      
                      <h4 className="text-xs font-bold text-white truncate mt-1">{p.name}</h4>
                      <p className="text-[10px] text-[#94a3b8] line-clamp-1 mt-0.5">{p.description}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-2 mt-2">
                      <span className="text-xs font-black text-cyan-400 font-mono">${p.price.toFixed(2)}</span>
                      <span className={`text-[9px] font-mono font-bold ${p.inStock ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {p.inStock ? "IN STOCK" : "RESTOCK LEVEL"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          /* Customer Profiles statistics subview */
          <div className="space-y-5 animate-fade-in text-left">
            <h2 className="text-lg font-extrabold text-white">Client Acquisition Profiles</h2>
            
            {loadingCustomers ? (
              <div className="py-12 bg-white/[0.02] text-center border border-white/10 font-mono text-xs text-slate-400">
                Loading client profile statistics...
              </div>
            ) : customers.length === 0 ? (
              <div className="py-12 bg-white/[0.02] text-center border border-white/10 font-mono text-xs text-slate-400">
                No custom customer profiles registered.
              </div>
            ) : (
              <div className="overflow-x-auto border border-white/10 rounded-2xl bg-white/[0.03] backdrop-blur-md shadow-sm text-left">
                <table className="w-full text-xs text-slate-300">
                  <thead className="bg-[#0c1424] text-[10px] font-mono uppercase text-indigo-300 border-b border-white/5 text-left">
                    <tr>
                      <th className="p-4">Customer Details</th>
                      <th className="p-4">Contact Phone</th>
                      <th className="p-4">Shipping Destination</th>
                      <th className="p-4 text-center">Orders Placed</th>
                      <th className="p-4 text-right">Invoiced Spent</th>
                      <th className="p-4 text-center">Purge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-left">
                    {customers.map(c => (
                      <tr key={c.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 text-left">
                          <span className="block font-bold text-white">{c.name}</span>
                          <span className="block text-[10px] font-mono text-slate-400 mt-0.5">{c.email}</span>
                        </td>
                        <td className="p-4 font-mono text-slate-350">{c.phone}</td>
                        <td className="p-4 max-w-[200px] truncate leading-normal text-slate-400" title={c.address}>
                          {c.address}
                        </td>
                        <td className="p-4 text-center font-bold font-mono text-indigo-300">{c.orderCount} purchases</td>
                        <td className="p-4 text-right font-bold font-mono text-cyan-400">${c.totalSpent.toFixed(2)}</td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleDeleteCustomer(c.id)}
                            className="text-slate-500 hover:text-red-400 transition cursor-pointer p-2 rounded-lg"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          /* Admin credentials settings panel */
          <div className="max-w-xl bg-white/[0.03] backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-sm animate-fade-in text-left">
            <h2 className="text-lg font-extrabold text-white">Root Credentials Sync</h2>
            <p className="text-xs text-slate-400 font-light mt-1 mb-6 leading-relaxed">
              Maintain the username, primary communication email, and secret password required to authenticate this confidential Administrative panel.
            </p>

            <form onSubmit={handleAdminProfileUpdate} className="space-y-5 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Admin Display Name</label>
                <input
                  type="text"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-indigo-500/50 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-300">Administrator Login Email</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-indigo-500/50 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-300">Update Password (Optional)</label>
                <input
                  type="password"
                  placeholder="Enter a new password or leave blank"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-indigo-500/50 focus:outline-hidden"
                />
              </div>

              {profileSuccess && (
                <p className="text-xs text-emerald-450 font-semibold">{profileSuccess}</p>
              )}

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 hover:brightness-110 px-6 py-3 text-xs font-bold tracking-wider text-white transition tracking-wider uppercase shadow-md cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>Save Admin profile specs</span>
              </button>
            </form>
          </div>
        )}

      </div>

      {/* Product Asset Builder Modal (Inside Tab context) */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0a0f1d] border border-white/10 rounded-3xl p-6 sm:p-8 text-white">
            <h3 className="text-lg font-extrabold text-white border-b border-white/5 pb-3 mb-5 text-left">
              {editingProduct ? "Revise Existing Product spec" : "Incorporate Brand New Product Asset"}
            </h3>

            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Product Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Smart Mug"
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Price USD ($)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 15.99"
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Category group</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#0c1424] px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden cursor-pointer"
                  >
                    <option value="Gadgets">Gadgets</option>
                    <option value="Kitchen & Home">Kitchen & Home</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Fulfillment Status</label>
                  <div className="flex gap-4 items-center h-8.5">
                    <label className="flex items-center gap-2 text-xs cursor-pointer text-slate-300">
                      <input
                        type="radio"
                        name="stockstatus"
                        checked={pInStock}
                        onChange={() => setPInStock(true)}
                        className="accent-indigo-500 cursor-pointer"
                      />
                      <span>Active In Stock</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs cursor-pointer text-slate-300">
                      <input
                        type="radio"
                        name="stockstatus"
                        checked={!pInStock}
                        onChange={() => setPInStock(false)}
                        className="accent-indigo-500 cursor-pointer"
                      />
                      <span>Restocking level</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-300">Product Unsplash Image URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={pImage}
                  onChange={(e) => setPImage(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden font-mono"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-300">Teaser Headline</label>
                <input
                  type="text"
                  placeholder="Brief 1-sentence teaser description"
                  value={pDescription}
                  onChange={(e) => setPDescription(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-bold text-slate-300">In-Depth Details</label>
                <textarea
                  rows={3}
                  placeholder="Full structural copywriting detailing advantages..."
                  value={pDetails}
                  onChange={(e) => setPDetails(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Highlights (One per line)</label>
                  <textarea
                    rows={3}
                    placeholder="Removable Rotor&#10;Waterproof IPX6"
                    value={pFeatures}
                    onChange={(e) => setPFeatures(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden resize-none font-mono"
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-slate-300">Specifications (One per line)</label>
                  <textarea
                    rows={3}
                    placeholder="Material: Stainless Steel&#10;Battery: 400mAh Cell"
                    value={pSpecs}
                    onChange={(e) => setPSpecs(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white focus:border-indigo-500/55 focus:outline-hidden resize-none font-mono"
                  />
                </div>
              </div>

              {pFormError && (
                <p className="text-xs text-red-400 font-semibold text-left">{pFormError}</p>
              )}

              <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2 rounded-xl border border-white/10 text-slate-300 hover:bg-white/5 cursor-pointer text-xs font-bold"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 text-white text-xs font-bold hover:brightness-110 transition cursor-pointer"
                >
                  Save Product Asset
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
