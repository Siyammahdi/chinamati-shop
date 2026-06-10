import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, Order, User, Customer } from "../types";

interface ShopContextType {
  products: Product[];
  orders: Order[];
  currentUser: User | null;
  loading: boolean;
  activeView: 'home' | 'login' | 'user-dashboard' | 'admin-dashboard';
  selectedProductId: string | null;
  currentCheckoutProduct: Product | null;
  isCheckoutOpen: boolean;
  isSslActive: boolean;
  sslPayload: any | null;
  
  // Auth actions
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  setupPassword: (userId: string, password: string) => Promise<boolean>;
  resetPassword: (userId: string, oldPass: string, newPass: string) => Promise<{ success: boolean; error?: string }>;
  updateAdminProfile: (name: string, email: string, password?: string) => Promise<boolean>;
  
  // App actions
  fetchProducts: () => Promise<void>;
  fetchOrders: () => Promise<void>;
  checkout: (orderDetails: { name: string; email: string; phone: string; address: string; paymentMethod: 'cod' | 'sslcommerz' }) => Promise<any>;
  updateOrderStatus: (orderId: string, orderStatus: string, paymentStatus: string) => Promise<boolean>;
  deleteProduct: (id: string) => Promise<boolean>;
  saveProduct: (productData: Partial<Product>) => Promise<boolean>;
  deleteCustomer: (id: string) => Promise<boolean>;
  setView: (view: 'home' | 'login' | 'user-dashboard' | 'admin-dashboard') => void;
  setSelectedProductId: (id: string | null) => void;
  openCheckout: (product: Product) => void;
  closeCheckout: () => void;
  setSslActive: (b: boolean) => void;
  triggerSslCommerz: (payload: any) => void;
  dbReset: () => Promise<void>;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeView, setWebActiveView] = useState<'home' | 'login' | 'user-dashboard' | 'admin-dashboard'>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [currentCheckoutProduct, setCurrentCheckoutProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isSslActive, setSslActive] = useState<boolean>(false);
  const [sslPayload, setSslPayload] = useState<any | null>(null);

  // Sync state with localStorage for sticky logins
  useEffect(() => {
    const savedUser = localStorage.getItem("shop_user");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
    
    // Initial fetch of core catalog assets
    Promise.all([fetchProducts(), fetchOrders()]).finally(() => {
      setLoading(false);
    });
  }, []);

  // Update localStorage when currentUser changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("shop_user", JSON.stringify(currentUser));
      // Adjust view if logged/unlogged
      if (currentUser.isAdmin && activeView === 'login') {
        setWebActiveView('admin-dashboard');
      } else if (!currentUser.isAdmin && activeView === 'login') {
        setWebActiveView('user-dashboard');
      }
    } else {
      localStorage.removeItem("shop_user");
    }
  }, [currentUser]);

  const setView = (view: 'home' | 'login' | 'user-dashboard' | 'admin-dashboard') => {
    // If not logged in and requesting dashboard, send to login
    if ((view === 'user-dashboard' || view === 'admin-dashboard') && !currentUser) {
      setWebActiveView('login');
      return;
    }
    // Prevent standard user from viewing admin
    if (view === 'admin-dashboard' && currentUser && !currentUser.isAdmin) {
      setWebActiveView('user-dashboard');
      return;
    }
    setWebActiveView(view);
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error("Error fetching products: ", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Error fetching orders: ", err);
    }
  };

  const login = async (email: string, password?: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCurrentUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error || "Login failed" };
      }
    } catch (err: any) {
      return { success: false, error: "Server connection failed" };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setWebActiveView('home');
  };

  const setupPassword = async (userId: string, password: string) => {
    try {
      const res = await fetch("/api/auth/password-setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCurrentUser(data.user);
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const resetPassword = async (userId: string, oldPass: string, newPass: string) => {
    try {
      const res = await fetch("/api/auth/password-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, oldPassword: oldPass, newPassword: newPass })
      });
      const data = await res.json();
      if (res.ok) {
        // Log user out to force re-auth
        logout();
        return { success: true };
      } else {
        return { success: false, error: data.error || "Reset failed" };
      }
    } catch (err) {
      return { success: false, error: "Network error resetting password" };
    }
  };

  const updateAdminProfile = async (name: string, email: string, password?: string) => {
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCurrentUser(data.admin);
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const checkout = async (orderDetails: { name: string; email: string; phone: string; address: string; paymentMethod: 'cod' | 'sslcommerz'; paymentStatus?: string }) => {
    if (!currentCheckoutProduct) return;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...orderDetails,
          items: [{ productId: currentCheckoutProduct.id, quantity: 1, price: currentCheckoutProduct.price }]
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // Auto update product and orders
        await fetchOrders();
        // Background auto log in
        setCurrentUser(data.user);
        return data;
      }
    } catch (err) {
      console.error(err);
    }
    return null;
  };

  const updateOrderStatus = async (orderId: string, orderStatus: string, paymentStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus, paymentStatus })
      });
      if (res.ok) {
        await fetchOrders();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const deleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchProducts();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const saveProduct = async (productData: Partial<Product>) => {
    try {
      const isEdit = !!productData.id;
      const url = isEdit ? `/api/products/${productData.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData)
      });
      
      if (res.ok) {
        await fetchProducts();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const deleteCustomer = async (id: string) => {
    try {
      const res = await fetch(`/api/customers/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchOrders();
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const openCheckout = (product: Product) => {
    setCurrentCheckoutProduct(product);
    setIsCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCurrentCheckoutProduct(null);
  };

  const triggerSslCommerz = (payload: any) => {
    setSslPayload(payload);
    setSslActive(true);
  };

  const dbReset = async () => {
    try {
      const res = await fetch("/api/db-reset", { method: "POST" });
      if (res.ok) {
        await fetchProducts();
        await fetchOrders();
        // Log out as db might have changed
        logout();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        orders,
        currentUser,
        loading,
        activeView,
        selectedProductId,
        currentCheckoutProduct,
        isCheckoutOpen,
        isSslActive,
        sslPayload,
        login,
        logout,
        setupPassword,
        resetPassword,
        updateAdminProfile,
        fetchProducts,
        fetchOrders,
        checkout,
        updateOrderStatus,
        deleteProduct,
        saveProduct,
        deleteCustomer,
        setView,
        setSelectedProductId,
        openCheckout,
        closeCheckout,
        setSslActive,
        triggerSslCommerz,
        dbReset
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};
