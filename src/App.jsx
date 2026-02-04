import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingCart, Upload, Search, ShieldCheck, Clock, Truck, Star, CheckCircle, 
  Menu, X, Trash2, ArrowLeft, ArrowRight, Plus, Minus, User, FileText, Loader2, 
  Stethoscope, Thermometer, TestTube, RefreshCw, Snowflake, Heart, Zap, 
  ChevronRight, Phone, Video, Mic, MicOff, VideoOff, PhoneOff, Facebook, 
  Instagram, Linkedin, Youtube, Smartphone, MapPin, ChevronDown, Grid, LogIn, Lock, Crown, Timer, Bike, AlertTriangle, Navigation, CreditCard, Banknote, Wallet, Package, LogOut
} from 'lucide-react';

// --- DATA ---
const PHARMEASY_MENU = [
  { 
    id: 'must_haves', label: 'Must Haves', 
    content: [{ title: 'Top Sellers', items: ['Dolo 650', 'Digene Gel', 'Vicks VapoRub'] }, { title: 'Trending Now', items: ['Whey Protein', 'Sunscreen SPF 50'] }]
  },
  { 
    id: 'health_concerns', label: 'Health Concerns', 
    content: [{ title: 'Stomach Care', items: ['Gas & Acidity', 'Digestion'] }, { title: 'Pain Relief', items: ['Headache', 'Muscle Pain'] }]
  },
  { 
    id: 'baby_care', label: 'Mother & Baby', 
    content: [{ title: 'Diapering', items: ['Pampers', 'Huggies', 'Wipes'] }, { title: 'Baby Food', items: ['Cerelac', 'Nan Pro', 'Formula'] }]
  }
];

const CATEGORIES = [
  { name: "Diabetes", icon: RefreshCw, color: "bg-blue-100 text-blue-600" },
  { name: "Heart Care", icon: Heart, color: "bg-red-100 text-red-600" },
  { name: "Stomach", icon: CheckCircle, color: "bg-green-100 text-green-600" },
  { name: "Cold & Flu", icon: Thermometer, color: "bg-orange-100 text-orange-600" },
  { name: "Baby Care", icon: Star, color: "bg-purple-100 text-purple-600" },
  { name: "First Aid", icon: ShieldCheck, color: "bg-teal-100 text-teal-600" },
];

const BRANDS = [
  { name: "Himalaya", color: "bg-green-100 text-green-700" },
  { name: "Dabur", color: "bg-orange-100 text-orange-700" },
  { name: "Accu-Chek", color: "bg-blue-100 text-blue-700" },
  { name: "Dettol", color: "bg-teal-100 text-teal-700" },
  { name: "Pampers", color: "bg-cyan-100 text-cyan-700" },
  { name: "Ensure", color: "bg-purple-100 text-purple-700" },
  { name: "Mamaearth", color: "bg-yellow-100 text-yellow-700" }
];

const NEW_LAUNCHES = [
  { id: 201, name: "Cetaphil Gentle Cleanser", price: 399, original: 550, discount: "27% OFF", desc: "For sensitive skin types.", manufacturer: "Galderma India" },
  { id: 202, name: "Kapiva Himalayan Shilajit", price: 999, original: 1499, discount: "33% OFF", desc: "Pure resin for stamina.", manufacturer: "Kapiva Ayurveda" },
  { id: 203, name: "Accu-Chek Instant", price: 1299, original: 1599, discount: "18% OFF", desc: "Glucometer with 10 strips.", manufacturer: "Roche Diabetes" },
  { id: 204, name: "Wow Omega 3 Capsules", price: 599, original: 899, discount: "33% OFF", desc: "Fish oil for heart health.", manufacturer: "Wow Skin Science" },
  { id: 205, name: "Pampers Active Baby (L)", price: 1199, original: 1499, discount: "20% OFF", desc: "Pack of 54 pants.", manufacturer: "P&G" },
];

const TRENDING_ITEMS = [
  { id: 301, name: "Horlicks Health Drink", price: 450, original: 520, discount: "13% OFF", desc: "Classic Malt 500g.", manufacturer: "HUL" },
  { id: 302, name: "Bournvita 750g Pack", price: 380, original: 430, discount: "11% OFF", desc: "Chocolate nutrition drink.", manufacturer: "Mondelez" },
  { id: 303, name: "Ensure Diabetes Care", price: 720, original: 850, discount: "15% OFF", desc: "Vanilla flavor 400g.", manufacturer: "Abbott" },
  { id: 304, name: "Protinex Tasty Chocolate", price: 650, original: 750, discount: "13% OFF", desc: "High protein for adults.", manufacturer: "Danone" },
  { id: 305, name: "Pediasure Vanilla", price: 590, original: 680, discount: "13% OFF", desc: "Growth drink for kids.", manufacturer: "Abbott" },
];

const LAB_TESTS_DATA = [
  { id: 'l1', title: "Healthy 2026 Full Body Checkup", desc: "Diagnostic tool for screening health.", price: 1449, original: 3599, discount: "60% OFF", bgColor: "bg-blue-50", textColor: "text-blue-600" },
  { id: 'l2', title: "Diabetes Care Package", desc: "Covers preventive care for diabetics.", price: 799, original: 1399, discount: "43% OFF", bgColor: "bg-orange-50", textColor: "text-orange-600" },
  { id: 'l3', title: "Basic Health Checkup", desc: "Assesses 47 essential body parameters.", price: 1049, original: 2249, discount: "53% OFF", bgColor: "bg-teal-50", textColor: "text-teal-600" },
  { id: 'l4', title: "Aarogyam Full Body", desc: "Includes Vitamin D & B12 tests.", price: 2499, original: 4599, discount: "46% OFF", bgColor: "bg-pink-50", textColor: "text-pink-600" },
];

const DOCTORS = [
  { id: 1, name: "Dr. Anjali Sharma", spec: "General Physician", exp: "8 Yrs", online: true, img: "bg-purple-200" },
  { id: 2, name: "Dr. Rahul Verma", spec: "Cardiologist", exp: "12 Yrs", online: true, img: "bg-blue-200" },
  { id: 3, name: "Dr. Neha Gupta", spec: "Pediatrician", exp: "5 Yrs", online: false, img: "bg-pink-200" },
];

const CUSTOMER_REVIEWS = [
  { name: "Rahul K.", loc: "Mumbai", rating: 5, text: "Super fast delivery! Got my medicines in 15 minutes." },
  { name: "Priya S.", loc: "Bangalore", rating: 5, text: "Genuine products. The lab test booking was smooth." },
  { name: "Amitabh B.", loc: "Delhi", rating: 4, text: "Very convenient app for elderly people." },
  { name: "Sneha R.", loc: "Chennai", rating: 5, text: "JetMed Plus membership is totally worth it." },
];

// --- HELPER COMPONENTS ---

const Header = ({ searchQuery, setSearchQuery, cart, setPage, handleSearch, isLoggedIn, setIsListening }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState('must_haves');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] md:text-xs font-bold text-center py-1.5 tracking-wider">
        🚀 FREE DELIVERY on orders above ₹499 | Use Code: JETNEW
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* 1. LOGO */}
          <div className="flex items-center cursor-pointer group" onClick={() => setPage('home')}>
            <div className="bg-blue-600 p-2 rounded-xl mr-2"><Zap className="h-6 w-6 text-white fill-white" /></div>
            <span className="text-xl md:text-2xl font-black text-gray-900 tracking-tighter italic">Jet<span className="text-blue-600">Med</span></span>
          </div>

          {/* 2. DESKTOP SEARCH & MENU (Hidden on Mobile) */}
          <div className="hidden md:flex flex-1 mx-10 items-center gap-6">
              <div className="relative group h-16 flex items-center" onMouseEnter={() => setIsMenuOpen(true)} onMouseLeave={() => setIsMenuOpen(false)}>
                <button className="flex items-center gap-2 font-bold text-gray-700 hover:text-blue-600 transition bg-gray-50 px-4 py-2 rounded-lg"><Grid className="w-5 h-5"/> Shop By Category <ChevronDown className="w-4 h-4"/></button>
                {isMenuOpen && (
                  <div className="absolute top-16 left-0 w-[800px] bg-white shadow-2xl rounded-b-2xl border-t border-gray-100 flex overflow-hidden z-50 h-[400px]">
                     <div className="w-1/3 bg-gray-50 border-r border-gray-100 p-2">
                        {PHARMEASY_MENU.map((item) => (
                           <div key={item.id} onMouseEnter={() => setActiveMenuId(item.id)} className={`px-4 py-3 cursor-pointer rounded-lg text-sm font-bold ${activeMenuId === item.id ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>{item.label}</div>
                        ))}
                     </div>
                     <div className="w-2/3 p-6 overflow-y-auto">
                        {PHARMEASY_MENU.find(m => m.id === activeMenuId)?.content.map((group, idx) => (
                           <div key={idx} className="mb-6"><h4 className="font-bold mb-2 text-gray-900">{group.title}</h4><div className="grid grid-cols-2 gap-2">{group.items.map((link, i) => (<span key={i} onClick={() => { setSearchQuery(link); setPage('store'); setIsMenuOpen(false); }} className="text-sm text-gray-500 hover:text-blue-600 cursor-pointer">{link}</span>))}</div></div>
                        ))}
                     </div>
                  </div>
                )}
              </div>

              {/* Desktop Search Bar */}
              <div className="relative w-full max-w-sm group">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search medicines..." 
                  className="w-full bg-gray-100 rounded-full py-2 px-10 outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button onClick={handleSearch} className="absolute left-3 top-2.5">
                   <Search className="h-5 w-5 text-gray-400 hover:text-blue-600 cursor-pointer"/>
                </button>
                <button onClick={() => setIsListening(true)} className="absolute right-3 top-2 p-1 hover:bg-gray-200 rounded-full transition"><Mic className="w-4 h-4 text-blue-600"/></button>
              </div>
          </div>

          {/* 3. ICONS & MOBILE TOGGLE */}
          <div className="flex items-center space-x-2 md:space-x-4">
              <button onClick={() => setPage('doctor')} className="hidden md:flex items-center gap-2 text-gray-700 hover:text-blue-600 font-bold bg-blue-50 px-4 py-2 rounded-full transition hover:bg-blue-100"><Video className="w-4 h-4" /> Consult</button>
              
              <button onClick={() => setPage('cart')} className="relative p-2">
                <ShoppingCart className="h-6 w-6 text-gray-700"/>
                {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cart.length}</span>}
              </button>
              
              {/* Desktop Login Button */}
              <button onClick={() => isLoggedIn ? setPage('dashboard') : setPage('login')} className={`hidden md:flex items-center gap-2 font-bold text-sm px-4 py-2 rounded-lg transition ${isLoggedIn ? 'bg-gray-900 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                {isLoggedIn ? <User className="w-4 h-4"/> : <LogIn className="w-4 h-4"/>} {isLoggedIn ? 'Profile' : 'Login'}
              </button>

              {/* 🟢 MOBILE MENU BUTTON (Hamburger) */}
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-gray-700">
                {isMobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
              </button>
          </div>
        </div>

        {/* 🟢 MOBILE SEARCH BAR (Row 2 - Only on Mobile) */}
        <div className="md:hidden pb-4">
          <div className="relative w-full">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search..." 
              className="w-full bg-gray-100 rounded-xl py-2 px-10 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handleSearch} className="absolute left-3 top-2.5">
               <Search className="h-5 w-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 🟢 MOBILE DRAWER MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-3 shadow-xl animate-fade-in-down">
           <button onClick={() => {setPage('doctor'); setIsMobileMenuOpen(false)}} className="w-full flex items-center gap-3 p-3 bg-blue-50 rounded-xl font-bold text-blue-700"><Video className="w-5 h-5"/> Consult Doctor</button>
           <button onClick={() => {setPage('store'); setIsMobileMenuOpen(false)}} className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl font-bold text-gray-700"><Grid className="w-5 h-5"/> Browse All Medicines</button>
           
           {isLoggedIn ? (
             <button onClick={() => {setPage('dashboard'); setIsMobileMenuOpen(false)}} className="w-full flex items-center gap-3 p-3 bg-gray-900 text-white rounded-xl font-bold"><User className="w-5 h-5"/> My Dashboard</button>
           ) : (
             <button onClick={() => {setPage('login'); setIsMobileMenuOpen(false)}} className="w-full flex items-center gap-3 p-3 bg-blue-600 text-white rounded-xl font-bold"><LogIn className="w-5 h-5"/> Login / Sign Up</button>
           )}
           
           <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                 <button onClick={() => {setSearchQuery("Diabetes"); setPage('store'); setIsMobileMenuOpen(false)}} className="text-sm text-gray-600 p-2 bg-gray-50 rounded-lg text-left">Diabetes Care</button>
                 <button onClick={() => {setSearchQuery("Baby"); setPage('store'); setIsMobileMenuOpen(false)}} className="text-sm text-gray-600 p-2 bg-gray-50 rounded-lg text-left">Baby Care</button>
              </div>
           </div>
        </div>
      )}
    </nav>
  );
};

const Footer = ({ setPage }) => {
    // 1. Get user data from storage
    const user = JSON.parse(localStorage.getItem('jetmed_user') || '{}');
    const isAdmin = user && user.role === 'admin';

    return (
      <footer className="bg-[#f2f7fb] pt-16 pb-8 text-gray-700 font-sans border-t border-blue-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-sm">
             <div><h4 className="font-bold text-gray-900 mb-4">Company</h4><ul className="space-y-2"><li>About Us</li><li>Careers</li><li>Blog</li></ul></div>
             <div><h4 className="font-bold text-gray-900 mb-4">Services</h4><ul className="space-y-2"><li>Order Medicine</li><li>Lab Tests</li><li>Doctor Consult</li></ul></div>
             <div><h4 className="font-bold text-gray-900 mb-4">Legal</h4><ul className="space-y-2"><li>Terms</li><li>Privacy</li><li>Return Policy</li></ul></div>
             <div><h4 className="font-bold text-gray-900 mb-4">Contact</h4><p className="font-bold text-blue-600 mb-2">1800-123-4567</p><div className="flex gap-4"><Facebook className="w-5 h-5"/><Instagram className="w-5 h-5"/><Linkedin className="w-5 h-5"/></div></div>
          </div>
          <p className="text-xs text-gray-400 text-center">© 2026 JetMed Technologies Pvt Ltd. All rights reserved.</p>
          
          {/* 🟢 SECURITY CHECK: Only show if isAdmin is true */}
          {isAdmin && (
            <div className="text-center mt-4">
              <button onClick={() => setPage('admin')} className="text-[10px] text-red-500 hover:text-red-700 transition uppercase tracking-widest font-bold border border-red-200 px-2 py-1 rounded bg-red-50">
                🔒 Admin Access
              </button>
            </div>
          )}
  
        </div>
      </footer>
    );
};

const LoginPopup = ({ showLoginPopup, setShowLoginPopup, setPage }) => {
    if (!showLoginPopup) return null;
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative text-center">
          <button onClick={() => setShowLoginPopup(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"><X/></button>
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"><Lock className="w-10 h-10 text-blue-600"/></div>
          <h2 className="text-2xl font-bold mb-2">Unlock Best Prices!</h2>
          <button onClick={() => { setPage('login'); setShowLoginPopup(false); }} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mt-4 hover:bg-blue-700">Login / Sign Up</button>
        </div>
      </div>
    );
};

const VoiceSearchOverlay = ({ isListening, setIsListening }) => {
    if (!isListening) return null;
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md animate-fade-in">
        <div className="text-center">
            <div className="relative">
              <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center animate-ping absolute top-0 left-0 opacity-50"></div>
              <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center relative shadow-2xl">
                  <Mic className="w-10 h-10 text-white"/>
              </div>
            </div>
            <h2 className="text-white text-2xl font-bold mt-8">Listening...</h2>
            <p className="text-gray-400 mt-2">Try saying "Dolo" or "Proteins"</p>
            <button onClick={() => setIsListening(false)} className="mt-8 text-white border border-white/30 px-6 py-2 rounded-full hover:bg-white/10">Cancel</button>
        </div>
      </div>
    );
};

// --- MAIN APP COMPONENT ---
const JetMedApp = () => {
  const [page, setPage] = useState('home'); 
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(36000); 
  const [dealTimeLeft, setDealTimeLeft] = useState(86400); 
  const searchInputRef = useRef(null);
  const [realOrders, setRealOrders] = useState([]); 

  // 🟢 LOAD DATA ON STARTUP
  useEffect(() => {
    const savedCart = localStorage.getItem('jetmed_cart');
    const savedUser = localStorage.getItem('jetmed_user');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedUser) setIsLoggedIn(true);
  }, []);
  
  // --- DATABASE STATE ---
  const [dbMedicines, setDbMedicines] = useState([]); 

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Video Call State
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [activeDoctor, setActiveDoctor] = useState(null);

  // Login State
  const [loginStep, setLoginStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  // Tracking Animation State
  const [trackProgress, setTrackProgress] = useState(0);

  // Dashboard State
  const [activeTab, setActiveTab] = useState('orders');

  // Voice Search State
  const [isListening, setIsListening] = useState(false);

  // Admin State
  const [newMed, setNewMed] = useState({
    name: "", price: "", category: "", manufacturer: "", image: ""
  });

  // 🟢 HORIZONTAL SCROLL FUNCTION
  const scroll = (id, direction) => {
    const container = document.getElementById(id);
    if (container) {
      const scrollAmount = direction === 'left' ? -300 : 300; 
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // --- ADMIN FUNCTIONS ---
  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://jetmed-api.onrender.com/api/medicines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMed)
      });
      if (response.ok) {
        alert("✅ Medicine Added Successfully!");
        setNewMed({ name: "", price: "", category: "", manufacturer: "", image: "" });
        const refreshRes = await fetch('https://jetmed-api.onrender.com/api/medicines');
        const refreshData = await refreshRes.json();
        setDbMedicines(refreshData);
        setPage('store');
      }
    } catch (err) {
      console.error("Error adding medicine:", err);
      alert("Failed to add medicine.");
    }
  };

  // --- TIMERS & EFFECTS ---
  useEffect(() => {
    fetch('https://jetmed-api.onrender.com/api/medicines')
      .then(res => res.json())
      .then(data => {
        console.log("✅ Data Loaded from DB:", data);
        setDbMedicines(data);
      })
      .catch(err => console.error("❌ Error fetching data:", err));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
    const dealTimer = setInterval(() => setDealTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
    const loginTimer = setInterval(() => { 
      if (!isLoggedIn && page === 'home') setShowLoginPopup(true); 
    }, 600000); 

    return () => { clearInterval(timer); clearInterval(dealTimer); clearInterval(loginTimer); };
  }, [isLoggedIn, page]);

  useEffect(() => {
    if (page === 'tracking') {
      const interval = setInterval(() => {
        setTrackProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [page]);

  // Fetch Real Orders when Dashboard opens
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('jetmed_user'));
    if (page === 'dashboard' && user && user._id) {
      fetch(`https://jetmed-api.onrender.com/api/orders/${user._id}`)
        .then(res => res.json())
        .then(data => setRealOrders(data))
        .catch(err => console.error("Error fetching orders:", err));
    }
  }, [page]);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${h}h : ${m}m : ${sec}s`;
  };

  // --- ACTIONS ---
  const addToCart = (item) => {
    const itemId = item._id || item.id;
    const existing = cart.find(x => (x._id || x.id) === itemId);
    let updatedCart;
    if (existing) {
        updatedCart = cart.map(x => (x._id || x.id) === itemId ? { ...x, qty: x.qty + 1 } : x);
    } else {
        updatedCart = [...cart, { ...item, id: itemId, qty: 1 }];
    }
    setCart(updatedCart);
    localStorage.setItem('jetmed_cart', JSON.stringify(updatedCart));
    alert(`${item.name} added to cart!`);
  };

  const reorder = (items) => {
    const bundle = { id: Date.now(), name: "Reorder Bundle", price: 450, qty: 1 };
    setCart([...cart, bundle]);
    alert("Items added to cart!");
    setPage('cart');
  };

  const updateQty = (id, change) => {
    const updatedCart = cart.map(x => {
      const currentId = x._id || x.id;
      if (currentId === id) return { ...x, qty: Math.max(1, x.qty + change) };
      return x;
    });
    setCart(updatedCart);
    localStorage.setItem('jetmed_cart', JSON.stringify(updatedCart));
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(x => (x._id || x.id) !== id);
    setCart(updatedCart);
    localStorage.setItem('jetmed_cart', JSON.stringify(updatedCart));
  };

  const handleSearch = () => {
    setPage('store');
    window.scrollTo(0, 0);
  };

  const startListening = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setSearchQuery("Dolo 650");
      setPage('store');
    }, 3000);
  };

  const bookLabTest = (test) => {
    alert(`Booking Confirmed for: ${test.title}\nOur agent will call you shortly.`);
  };

  const joinMembership = () => {
    if (!isLoggedIn) {
      alert("Please login first to join membership.");
      setPage('login');
    } else {
      alert("Welcome to JetMed Plus! Membership activated.");
    }
  };

  const handlePayment = async () => {
    const user = JSON.parse(localStorage.getItem('jetmed_user'));
    if (!user || !user._id) {
      alert("Please login to complete your purchase.");
      setPage('login');
      return;
    }
    setIsProcessingPayment(true);
    const orderData = {
      userId: user._id,
      items: cart.map(item => ({ name: item.name, price: item.price, qty: item.qty })),
      totalAmount: cart.reduce((a, c) => a + c.price * c.qty, 0),
      paymentMethod: paymentMethod
    };
    try {
      const response = await fetch('https://jetmed-api.onrender.com/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const data = await response.json();
      if (response.ok) {
        setTimeout(() => {
          setIsProcessingPayment(false);
          setCart([]); 
          setPage('tracking');
        }, 2000);
      } else {
        alert("Order Failed: " + (data.message || "Unknown Error"));
        setIsProcessingPayment(false);
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Network Error: Is your backend server running?");
      setIsProcessingPayment(false); 
    }
  };

  const openProduct = (item) => {
    setSelectedProduct(item);
    setPage('product');
  };

  // --- PAGES ---

  // 1. DASHBOARD
  if (page === 'dashboard') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <div className="max-w-7xl mx-auto w-full p-8 flex gap-8">
           <div className="w-1/4 bg-white rounded-3xl shadow-sm h-fit p-6">
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">D</div>
                 <div><h3 className="font-bold text-lg">Dad</h3><p className="text-sm text-gray-500">+91 98765 43210</p></div>
              </div>
              <nav className="space-y-2">
                 <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'orders' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}><Package className="w-5 h-5"/> Orders</button>
                 <button onClick={() => setActiveTab('wallet')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'wallet' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}><Wallet className="w-5 h-5"/> Wallet</button>
                 <button onClick={() => setActiveTab('address')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${activeTab === 'address' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}><MapPin className="w-5 h-5"/> Addresses</button>
                 <button onClick={() => { setIsLoggedIn(false); setPage('home'); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-50 mt-8"><LogOut className="w-5 h-5"/> Logout</button>
              </nav>
           </div>
           <div className="w-3/4">
              {activeTab === 'orders' && (
                 <div>
                    <h2 className="text-2xl font-bold mb-6">Order History</h2>
                    {realOrders.length === 0 ? (
                      <div className="text-gray-500 text-center py-10">No orders found. Go buy something!</div>
                    ) : (
                      <div className="space-y-4">
                         {realOrders.map(order => (
                            <div key={order._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                               <div>
                                  <div className="flex gap-4 items-center mb-2">
                                     <span className="font-bold text-gray-900">Order #{order._id.slice(-6)}</span>
                                     <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded font-bold">{order.status || 'Confirmed'}</span>
                                  </div>
                                  <p className="text-gray-500 text-sm mb-1">{new Date(order.createdAt).toLocaleDateString()}</p>
                                  <div className="text-sm text-gray-700">
                                    {order.items.map(i => i.name).join(", ")}
                                  </div>
                               </div>
                               <div className="text-right">
                                  <p className="font-bold text-xl mb-3">₹{order.totalAmount}</p>
                                  <button onClick={() => alert("Reorder feature coming soon!")} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700">Reorder</button>
                               </div>
                            </div>
                         ))}
                      </div>
                    )}
                 </div>
              )}
              {activeTab === 'wallet' && (
                 <div>
                    <h2 className="text-2xl font-bold mb-6">JetMed Wallet</h2>
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white w-full max-w-md shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10"></div>
                       <p className="opacity-80 mb-2">Available Balance</p>
                       <h3 className="text-5xl font-bold mb-8">₹450.00</h3>
                       <button className="bg-white/20 backdrop-blur px-6 py-2 rounded-lg font-bold border border-white/30 hover:bg-white/30">+ Add Money</button>
                    </div>
                 </div>
              )}
              {activeTab === 'address' && (
                 <div>
                    <h2 className="text-2xl font-bold mb-6">Saved Addresses</h2>
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 flex justify-between items-center">
                       <div className="flex gap-4">
                          <div className="bg-gray-100 p-3 rounded-full h-fit"><Package className="w-6 h-6 text-gray-600"/></div>
                          <div><h4 className="font-bold">Home</h4><p className="text-gray-500 text-sm w-64">Flat 402, Sunshine Apts, MG Road, Bangalore - 560001</p></div>
                       </div>
                       <button className="text-blue-600 font-bold text-sm">Edit</button>
                    </div>
                 </div>
              )}
           </div>
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  }

  // 2. PAYMENT GATEWAY
  if (page === 'payment') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <div className="flex-1 max-w-3xl mx-auto w-full p-4 md:p-8">
          <button onClick={() => setPage('cart')} className="flex items-center text-gray-500 hover:text-blue-600 mb-6"><ArrowLeft className="w-4 h-4 mr-1"/> Back to Cart</button>
          <h1 className="text-2xl font-bold mb-6">Select Payment Method</h1>
          <div className="grid gap-4 mb-8">
            <div onClick={() => setPaymentMethod('upi')} className={`p-4 border-2 rounded-2xl cursor-pointer flex items-center transition-all ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mr-4"><Smartphone className="w-6 h-6 text-blue-600"/></div>
              <div><h3 className="font-bold">UPI</h3><p className="text-sm text-gray-500">Google Pay, PhonePe, Paytm</p></div>
              <div className={`ml-auto w-5 h-5 rounded-full border-2 ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}></div>
            </div>
            <div onClick={() => setPaymentMethod('card')} className={`p-4 border-2 rounded-2xl cursor-pointer flex items-center transition-all ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mr-4"><CreditCard className="w-6 h-6 text-purple-600"/></div>
              <div><h3 className="font-bold">Credit / Debit Card</h3><p className="text-sm text-gray-500">Visa, Mastercard, Rupay</p></div>
              <div className={`ml-auto w-5 h-5 rounded-full border-2 ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}></div>
            </div>
            <div onClick={() => setPaymentMethod('cod')} className={`p-4 border-2 rounded-2xl cursor-pointer flex items-center transition-all ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mr-4"><Banknote className="w-6 h-6 text-green-600"/></div>
              <div><h3 className="font-bold">Cash on Delivery</h3><p className="text-sm text-gray-500">Pay when you receive</p></div>
              <div className={`ml-auto w-5 h-5 rounded-full border-2 ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}></div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-blue-600">
             <div className="flex justify-between text-xl font-bold mb-4"><span>Total to Pay</span><span>₹{cart.reduce((a,c)=>a+c.price*c.qty,0)}</span></div>
             <button onClick={handlePayment} disabled={isProcessingPayment} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center">
                {isProcessingPayment ? <><Loader2 className="animate-spin mr-2"/> Processing...</> : "Pay Securely"}
             </button>
          </div>
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  }

  // 3. LIVE MAP TRACKING PAGE
  if (page === 'tracking') {
     return (
        <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
           <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
           <div className="flex-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#e5e7eb] opacity-100">
                 <div className="absolute w-full h-full" style={{ backgroundImage: 'linear-gradient(#d1d5db 1px, transparent 1px), linear-gradient(90deg, #d1d5db 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                 <div className="absolute top-1/2 left-0 w-full h-8 bg-gray-400 transform -translate-y-1/2"></div>
                 <div className="absolute top-0 left-1/3 h-full w-8 bg-gray-400"></div>
                 <div className="absolute top-10 left-10 bg-blue-200 w-24 h-24 rounded border-4 border-blue-300 flex items-center justify-center font-bold text-blue-500">Store</div>
                 <div className="absolute bottom-40 right-10 bg-green-200 w-24 h-24 rounded-full border-4 border-green-300 flex items-center justify-center font-bold text-green-600"><MapPin className="w-8 h-8"/></div>
                 <div className="absolute z-20 transition-all duration-100 ease-linear" style={{ top: `${10 + (trackProgress * 0.6)}%`, left: `${10 + (trackProgress * 0.8)}%` }}>
                    <div className="bg-white p-2 rounded-full shadow-xl border-2 border-blue-600"><Bike className="w-8 h-8 text-blue-600 fill-current" /></div>
                    <div className="bg-black text-white text-xs px-2 py-1 rounded mt-1 whitespace-nowrap">Rahul is on the way</div>
                 </div>
              </div>
              <div className="absolute bottom-0 w-full p-4 z-30">
                 <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-6 mb-8 border border-gray-200 animate-slide-up">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                       <div><h2 className="text-xl font-bold text-green-600 flex items-center"><Clock className="w-5 h-5 mr-2"/> Arriving in {Math.max(1, 15 - Math.floor(trackProgress/6))} mins</h2><p className="text-gray-500 text-sm">Order #JET99282 • {cart.length} Items</p></div>
                       <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center animate-pulse"><Navigation className="w-6 h-6 text-blue-600"/></div>
                    </div>
                    <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500 text-xl">R</div><div><p className="font-bold text-lg">Rahul (Delivery Partner)</p><p className="text-xs text-gray-500">Vaccinated • 4.8 Rating • Driving Safely</p></div><button className="ml-auto bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition hover:scale-110"><Phone className="w-5 h-5"/></button></div>
                 </div>
              </div>
           </div>
        </div>
     );
  }

  // 4. VIDEO CONSULTATION
  if (page === 'call') {
    return (
      <div className="h-screen bg-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center"><div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse"><User className="w-16 h-16 text-gray-500" /></div><h2 className="text-white text-2xl font-bold">{activeDoctor?.name}</h2><p className="text-blue-400">Connecting secure line...</p></div>
        </div>
        <div className="absolute bottom-10 flex gap-6 bg-gray-800/80 backdrop-blur p-4 rounded-full">
           <button onClick={() => setMicOn(!micOn)} className={`p-4 rounded-full ${micOn ? 'bg-gray-600' : 'bg-red-500'} text-white`}>{micOn ? <Mic /> : <MicOff />}</button>
           <button onClick={() => setVideoOn(!videoOn)} className={`p-4 rounded-full ${videoOn ? 'bg-gray-600' : 'bg-red-500'} text-white`}>{videoOn ? <Video /> : <VideoOff />}</button>
           <button onClick={() => setPage('doctor')} className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700"><PhoneOff /></button>
        </div>
      </div>
    );
  }

  // 5. DOCTOR LIST
  if (page === 'doctor') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <div className="max-w-7xl mx-auto px-4 py-8">
           <button onClick={() => setPage('home')} className="flex items-center text-gray-500 mb-6 hover:text-blue-600"><ArrowLeft className="w-4 h-4 mr-1"/> Back</button>
           <h1 className="text-3xl font-bold mb-8">Video Consultation</h1>
           <div className="grid md:grid-cols-3 gap-6">
             {DOCTORS.map(doc => (
                 <div key={doc.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition">
                    <div className="flex items-center gap-4 mb-4"><div className={`w-16 h-16 ${doc.img} rounded-full flex items-center justify-center`}><User className="w-8 h-8 text-gray-700"/></div><div><h3 className="font-bold text-lg">{doc.name}</h3><p className="text-blue-600 text-sm">{doc.spec}</p></div></div>
                    <button onClick={() => { setActiveDoctor(doc); setPage('call'); }} className={`w-full py-2 rounded-full font-bold ${doc.online ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400'}`}>{doc.online ? 'Video Call' : 'Offline'}</button>
                 </div>
             ))}
           </div>
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  }

  
// 6. PRODUCT DETAILS (Responsive Fixed 📱)
  if (page === 'product' && selectedProduct) {
    return (
      <div className="min-h-screen bg-gray-50">
         <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
         <div className="max-w-7xl mx-auto px-4 py-8">
            <button onClick={() => setPage('store')} className="flex items-center text-gray-500 hover:text-blue-600 mb-6"><ArrowLeft className="w-4 h-4 mr-1"/> Back to Store</button>
            
            {/* 🟢 Responsive Container: Stacks on mobile, Row on desktop */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row gap-8 md:gap-12">
               
               {/* Left Side: Image */}
               <div className="w-full md:w-1/3 flex items-center justify-center bg-gray-50 rounded-2xl p-8 relative">
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">{selectedProduct.discount || "10% OFF"}</span>
                  {selectedProduct.image ? (
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-64 object-contain" />
                  ) : (
                    <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-lg text-4xl text-gray-300 font-bold">IMG</div>
                  )}
               </div>

               {/* Right Side: Details */}
               <div className="w-full md:w-2/3">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h1>
                  <p className="text-gray-500 mb-4 text-lg">By {selectedProduct.manufacturer}</p>
                  
                  <div className="flex items-end gap-4 mb-8">
                      <span className="text-4xl font-bold text-gray-900">₹{selectedProduct.price}</span>
                      <span className="text-xl text-gray-400 line-through mb-1">₹{selectedProduct.original || (selectedProduct.price + 50)}</span>
                  </div>

                  {/* 🟢 Buttons Stack on very small screens */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                      <button onClick={() => addToCart(selectedProduct)} className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-bold text-lg hover:bg-blue-50">Add to Cart</button>
                      <button onClick={() => { addToCart(selectedProduct); setPage('cart'); }} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-xl">Buy Now</button>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                     <h3 className="font-bold text-blue-900 mb-2 flex items-center"><ShieldCheck className="w-5 h-5 mr-2"/> Safety Advice</h3>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center"><AlertTriangle className="w-4 h-4 text-orange-500 mr-2"/><span className="text-sm">Alcohol: Unsafe</span></div>
                        <div className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2"/><span className="text-sm">Pregnancy: Safe</span></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <Footer setPage={setPage} />
      </div>
    );
  }

  // 7. CART (Responsive Fixed 📱)
  if (page === 'cart') {
     return (
        <div className="min-h-screen bg-gray-50">
           <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
           <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center"><ShoppingCart className="w-6 h-6 mr-2"/> Shopping Cart</h2>
              
              {cart.length === 0 ? (
                 <div className="text-center py-20">
                    <p className="text-gray-500 mb-4">Your cart is empty.</p>
                    <button onClick={() => setPage('home')} className="text-blue-600 font-bold">Start Shopping</button>
                 </div> 
              ) : (
                 <div className="space-y-4">
                    {cart.map(item => (
                       /* 🟢 Stacks items vertically on mobile, horizontally on desktop */
                       <div key={item._id || item.id} className="bg-white p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-sm gap-4">
                          <div>
                             <h3 className="font-bold text-lg">{item.name}</h3>
                             <p className="text-gray-500">₹{item.price} x {item.qty}</p>
                          </div>
                          
                          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                             <div className="flex items-center bg-gray-100 rounded-lg">
                                <button onClick={() => updateQty(item._id || item.id, -1)} className="p-2 hover:bg-gray-200 rounded-l-lg"><Minus className="w-4 h-4"/></button>
                                <span className="font-bold w-8 text-center">{item.qty}</span>
                                <button onClick={() => updateQty(item._id || item.id, 1)} className="p-2 hover:bg-gray-200 rounded-r-lg"><Plus className="w-4 h-4"/></button>
                             </div>
                             <button onClick={() => removeFromCart(item._id || item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full"><Trash2 className="w-5 h-5"/></button>
                          </div>
                       </div>
                    ))}
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600 mt-8">
                       <div className="flex justify-between text-xl font-bold mb-4">
                          <span>Total to Pay</span>
                          <span>₹{cart.reduce((a,c)=>a+c.price*c.qty,0)}</span>
                       </div>
                       <button onClick={() => setPage('payment')} className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition">Proceed to Pay</button>
                    </div>
                 </div>
              )}
           </div>
        </div>
     );
  }

  // 8. STORE PAGE (SEARCH RESULTS)
  if (page === 'store') {
    const allItems = [...dbMedicines, ...NEW_LAUNCHES, ...TRENDING_ITEMS];
    const filteredItems = searchQuery 
      ? allItems.filter(item => 
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      : allItems;
    const uniqueItems = Array.from(new Map(filteredItems.map(item => [item._id || item.id, item])).values());

    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <div className="max-w-7xl mx-auto px-4 py-8">
           <button onClick={() => setPage('home')} className="flex items-center text-gray-500 hover:text-blue-600 mb-6"><ArrowLeft className="w-4 h-4 mr-1"/> Back</button>
           <h2 className="text-2xl font-bold mb-6">Results for "{searchQuery || 'All Medicines'}"</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {uniqueItems.map(item => (
                 <div key={item._id || item.id} onClick={() => openProduct(item)} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer">
                    <div className="h-48 bg-white rounded-lg mb-3 flex items-center justify-center font-bold text-gray-300 overflow-hidden">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                      ) : (
                        "IMG"
                      )}
                    </div>
                    <h3 className="font-bold line-clamp-1">{item.name}</h3>
                    <p className="text-gray-500 text-sm">₹{item.price}</p>
                    <button onClick={(e)=>{e.stopPropagation(); addToCart(item)}} className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg text-sm">Add</button>
                 </div>
             ))}
           </div>
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  }

  // 9. LOGIN PAGE (Now Connected to Backend 🔌)
  if (page === 'login') {
    
    // Function to handle Real Login
    const handleLogin = async () => {
      // 1. Validation: Don't allow empty phone numbers
      if (!phoneNumber || phoneNumber.length < 10) {
        alert("Please enter a valid 10-digit phone number.");
        return;
      }

      setLoading(true);

      try {
        // 2. Send data to your new Backend Route
        const response = await fetch('https://jetmed-api.onrender.com/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phoneNumber }) // Send the phone number state
        });

        const data = await response.json();

        if (response.ok) {
          // 3. SUCCESS: Server found/created the user
          setIsLoggedIn(true);
          
          // Save user to LocalStorage so they stay logged in on refresh
          localStorage.setItem('jetmed_user', JSON.stringify(data));
          
          alert(`Welcome, ${data.name || 'User'}!`); // Show their name from DB
          setPage('home');
        } else {
          // 4. ERROR: Server rejected it
          alert(data.message || "Login failed. Check server console.");
        }
      } catch (error) {
        console.error("Login connection error:", error);
        alert("Could not connect to the server. Is it running?");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen flex bg-white">
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-indigo-800 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
           <Zap className="w-20 h-20 mb-6 text-yellow-400 fill-current animate-bounce" />
           <h1 className="text-5xl font-black mb-4">JetMed</h1>
           <p className="text-xl text-blue-100 text-center">Your health companion for lightning fast delivery.</p>
        </div>
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50">
           <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl">
              <button onClick={() => setPage('home')} className="mb-6 flex items-center text-gray-400 hover:text-blue-600"><ArrowLeft className="w-4 h-4 mr-2"/> Back to Home</button>
              
              {loginStep === 1 ? (
                <>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back 👋</h2>
                  <div className="space-y-4 mt-6">
                     <div className="flex">
                        <span className="bg-gray-100 border border-gray-300 border-r-0 rounded-l-xl px-4 flex items-center font-bold">+91</span>
                        <input 
                          type="tel" 
                          value={phoneNumber} 
                          onChange={(e) => setPhoneNumber(e.target.value)} 
                          className="w-full px-4 py-3 border border-gray-300 rounded-r-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-lg" 
                          placeholder="98765 43210"
                        />
                     </div>
                     <button 
                        onClick={() => { 
                           if(phoneNumber.length === 10) {
                             setLoading(true); 
                             setTimeout(() => { setLoading(false); setLoginStep(2); }, 1000); 
                           } else {
                             alert("Enter valid 10-digit number");
                           }
                        }} 
                        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center"
                     >
                        {loading ? <Loader2 className="animate-spin"/> : "Get OTP"}
                     </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Verify OTP 🔒</h2>
                  <p className="text-gray-500 mb-6">Sent to {phoneNumber}</p>
                  <div className="flex gap-4 justify-center mb-8">
                    {otp.map((_, i) => (<input key={i} type="text" maxLength="1" className="w-14 h-14 border-2 border-gray-200 rounded-xl text-center text-2xl font-bold focus:border-blue-600 outline-none" />))}
                  </div>
                  
                  {/* 🟢 THIS BUTTON NOW CALLS THE REAL BACKEND */}
                  <button 
                    onClick={handleLogin} 
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center"
                  >
                    {loading ? <Loader2 className="animate-spin"/> : "Login Securely"}
                  </button>
               </>
              )}
           </div>
        </div>
      </div>
    );
  }

// 10. ADMIN PAGE (Updated with Delete Feature 🗑️)
  if (page === 'admin') {

    // Logic to delete an item
    const handleDelete = async (id) => {
      // 1. Confirm with the user
      if (!window.confirm("Are you sure you want to delete this item?")) return;
      
      try {
        // 2. Call the new DELETE route
        const response = await fetch(`https://jetmed-api.onrender.com/api/medicines/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          // 3. Refresh the list immediately
          const refreshRes = await fetch('https://jetmed-api.onrender.com/api/medicines');
          const refreshData = await refreshRes.json();
          setDbMedicines(refreshData);
          alert("Item deleted!");
        }
      } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to delete.");
      }
    };

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <div className="flex-1 max-w-5xl mx-auto w-full p-8">
          <button onClick={() => setPage('home')} className="flex items-center text-gray-500 mb-6 hover:text-blue-600">
            <ArrowLeft className="w-4 h-4 mr-1"/> Back to Store
          </button>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* LEFT SIDE: Add Form */}
            <div>
              <h1 className="text-2xl font-bold mb-6 text-gray-800">Add New Medicine</h1>
              <form onSubmit={handleAddMedicine} className="bg-white p-6 rounded-3xl shadow-lg space-y-4 border border-gray-100">
                <div>
                   <label className="text-sm font-bold text-gray-600 ml-1">Name</label>
                   <input type="text" className="w-full p-3 border rounded-xl mt-1" placeholder="e.g. Crocin" value={newMed.name} onChange={(e) => setNewMed({...newMed, name: e.target.value})} required />
                </div>
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <label className="text-sm font-bold text-gray-600 ml-1">Price (₹)</label>
                    <input type="number" className="w-full p-3 border rounded-xl mt-1" placeholder="50" value={newMed.price} onChange={(e) => setNewMed({...newMed, price: e.target.value})} required />
                  </div>
                  <div className="w-1/2">
                    <label className="text-sm font-bold text-gray-600 ml-1">Category</label>
                    <input type="text" className="w-full p-3 border rounded-xl mt-1" placeholder="Fever" value={newMed.category} onChange={(e) => setNewMed({...newMed, category: e.target.value})} required />
                  </div>
                </div>
                <div>
                   <label className="text-sm font-bold text-gray-600 ml-1">Manufacturer</label>
                   <input type="text" className="w-full p-3 border rounded-xl mt-1" placeholder="Company Name" value={newMed.manufacturer} onChange={(e) => setNewMed({...newMed, manufacturer: e.target.value})} required />
                </div>
                <div>
                   <label className="text-sm font-bold text-gray-600 ml-1">Image URL</label>
                   <input type="text" className="w-full p-3 border rounded-xl mt-1" placeholder="https://..." value={newMed.image} onChange={(e) => setNewMed({...newMed, image: e.target.value})} required />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">Add to Inventory</button>
              </form>
            </div>

            {/* RIGHT SIDE: Current Inventory List with Delete Button */}
            <div>
              <h1 className="text-2xl font-bold mb-6 text-gray-800">Current Inventory ({dbMedicines.length})</h1>
              <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col h-[500px]">
                <div className="overflow-y-auto flex-1 p-2">
                  {dbMedicines.length === 0 ? (
                    <div className="text-center text-gray-400 mt-20">No medicines in database.</div>
                  ) : (
                    dbMedicines.map((med) => (
                      <div key={med._id} className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-blue-50 transition rounded-xl group">
                        <div className="flex items-center gap-3">
                           {/* Tiny Thumbnail */}
                           <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                              {med.image ? <img src={med.image} className="w-full h-full object-cover"/> : <div className="text-[8px] text-center pt-3 text-gray-400">IMG</div>}
                           </div>
                           <div>
                             <p className="font-bold text-gray-900 leading-tight">{med.name}</p>
                             <p className="text-xs text-gray-500">₹{med.price} • {med.category}</p>
                           </div>
                        </div>
                        <button 
                          onClick={() => handleDelete(med._id)}
                          className="p-2 text-red-400 hover:text-white hover:bg-red-500 rounded-lg transition"
                          title="Delete Item"
                        >
                          <Trash2 className="w-5 h-5"/>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer setPage={setPage} />
      </div>
    );
  }

  // 2. HOME PAGE (ALL SLIDERS ENABLED ↔️)
  if (page === 'home') {
    
    // 🟢 DATA FOR SLIDERS (Sample data so it looks good immediately)
    const SLIDER_ITEMS = [
      { id: 101, name: "Sugar Free Gold", price: 240, image: "https://www.netmeds.com/images/product-v1/600x600/356230/sugar_free_gold_pellets_500_s_0.jpg", discount: "15% OFF" },
      { id: 102, name: "Chyawanprash", price: 350, image: "https://www.netmeds.com/images/product-v1/600x600/15917/dabur_chyawanprash_awaleha_1_kg_0.jpg", discount: "10% OFF" },
      { id: 103, name: "Accu-Chek Active", price: 850, image: "https://www.netmeds.com/images/product-v1/600x600/821295/accu_chek_active_test_strips_50_s_0.jpg", discount: "5% OFF" },
      { id: 104, name: "Horlicks Junior", price: 290, image: "https://www.netmeds.com/images/product-v1/600x600/113642/junior_horlicks_stage_1_health_nutrition_drink_vanilla_flavor_500_gm_jar_0.jpg", discount: "8% OFF" },
      { id: 105, name: "Revital H", price: 550, image: "https://www.netmeds.com/images/product-v1/600x600/11054/revital_h_capsule_60_s_0.jpg", discount: "20% OFF" },
      { id: 106, name: "Vicks Vaporub", price: 45, image: "https://www.netmeds.com/images/product-v1/600x600/103994/vicks_vaporub_50_ml_0.jpg", discount: "2% OFF" },
    ];

    const CONCERNS = [
      { id: 'c1', name: "Diabetes", icon: "🩸" },
      { id: 'c2', name: "Heart Care", icon: "❤️" },
      { id: 'c3', name: "Stomach", icon: "🤢" },
      { id: 'c4', name: "Muscle Pain", icon: "💪" },
      { id: 'c5', name: "Eye Care", icon: "👁️" },
      { id: 'c6', name: "Skin Care", icon: "✨" },
      { id: 'c7', name: "Baby Care", icon: "👶" },
      { id: 'c8', name: "Covid Essentials", icon: "😷" },
    ];

    return (
      <div className="font-sans text-gray-800 bg-gray-50 min-h-screen pb-20 overflow-x-hidden">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} cart={cart} setPage={setPage} handleSearch={handleSearch} isLoggedIn={isLoggedIn} setIsListening={setIsListening}/>
        <LoginPopup showLoginPopup={showLoginPopup} setShowLoginPopup={setShowLoginPopup} setPage={setPage}/>
        <VoiceSearchOverlay isListening={isListening} setIsListening={setIsListening}/>

        {/* HERO SECTION */}
        <div className="relative bg-gradient-to-br from-blue-50 to-white pt-8 pb-16 md:pt-12 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h1 className="text-4xl md:text-7xl font-black text-gray-900 leading-tight mb-4">
                Pharmacy in <br/><span className="text-blue-600">Your Pocket.</span>
              </h1>
              <p className="text-gray-500 mb-8 text-sm md:text-lg">Medicines delivered to your doorstep in 10 minutes.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => setPage('store')} className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg transition transform hover:scale-105">Order Now</button>
                <button className="w-full sm:w-auto bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50">Upload Rx</button>
              </div>
            </div>
            <div className="hidden md:flex md:w-1/2 justify-center">
              <div className="w-80 h-80 bg-blue-100 rounded-full flex items-center justify-center animate-pulse">
                <Truck className="w-32 h-32 text-blue-500" />
              </div>
            </div>
          </div>
        </div>

        {/* 🟢 SLIDER 1: SHOP BY CONCERN (Now Sliding! 🩺) */}
        <div className="max-w-7xl mx-auto px-4 mt-8 relative group">
           <div className="flex justify-between items-end mb-6">
              <div><h2 className="text-2xl font-bold text-gray-900">Shop by Concern 🩺</h2><p className="text-gray-500 text-sm">Find medicines by health issue</p></div>
              <div className="flex gap-2">
                 <button onClick={() => scroll('slider-concerns', 'left')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowLeft className="w-5 h-5"/></button>
                 <button onClick={() => scroll('slider-concerns', 'right')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowRight className="w-5 h-5"/></button>
              </div>
           </div>
           
           <div id="slider-concerns" className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth">
              {CONCERNS.map((concern) => (
                 <div key={concern.id} onClick={() => {setSearchQuery(concern.name); setPage('store')}} className="min-w-[140px] snap-start bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center justify-center gap-3 group">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-3xl group-hover:bg-blue-600 group-hover:text-white transition duration-300 shadow-inner">
                       {concern.icon}
                    </div>
                    <span className="font-bold text-gray-700">{concern.name}</span>
                 </div>
              ))}
           </div>
        </div>

        {/* 🟢 SLIDER 2: NEW LAUNCHES (Now Sliding! 🚀) */}
        <div className="max-w-7xl mx-auto px-4 mt-12 relative group">
           <div className="flex justify-between items-end mb-6">
              <div><h2 className="text-2xl font-bold text-gray-900">New Launches 🚀</h2><p className="text-gray-500 text-sm">Fresh stock just arrived</p></div>
              <div className="flex gap-2">
                 <button onClick={() => scroll('slider-new', 'left')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowLeft className="w-5 h-5"/></button>
                 <button onClick={() => scroll('slider-new', 'right')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowRight className="w-5 h-5"/></button>
              </div>
           </div>
           <div id="slider-new" className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth">
              {/* Combine DB items with Sample Items so it's never empty */}
              {(dbMedicines.length > 0 ? dbMedicines.slice(-5).reverse() : SLIDER_ITEMS).map((item) => (
                 <div key={item._id || item.id} className="min-w-[200px] md:min-w-[240px] snap-start bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => {setSelectedProduct(item); setPage('product')}}>
                    <div className="relative bg-gray-50 h-32 rounded-xl mb-4 flex items-center justify-center p-2">
                       <img src={item.image} alt={item.name} className="h-full object-contain mix-blend-multiply" />
                       <span className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">NEW</span>
                    </div>
                    <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                    <div className="flex justify-between items-center mt-2">
                       <span className="font-bold text-lg">₹{item.price}</span>
                       <button className="bg-blue-50 text-blue-600 p-1.5 rounded-lg hover:bg-blue-600 hover:text-white transition"><Plus className="w-4 h-4"/></button>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* MEMBERSHIP AD */}
        <section className="py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                <div className="relative z-10 mb-6 md:mb-0">
                    <div className="flex items-center gap-2 mb-2"><Crown className="w-6 h-6 text-yellow-200 fill-current"/><h2 className="text-3xl font-black uppercase tracking-wider">JetMed Plus</h2></div>
                    <p className="text-lg font-medium text-yellow-100">Save extra 5% on every order + FREE Delivery.</p>
                </div>
                <button onClick={() => alert("Membership feature coming soon!")} className="bg-white text-orange-600 px-8 py-4 rounded-full font-black text-lg hover:bg-orange-50 transition shadow-lg relative z-10 transform hover:scale-105">Join Now @ ₹199/yr</button>
                </div>
            </div>
        </section>

        {/* 🟢 SLIDER 3: TRENDING (Now Sliding! 🔥) */}
        <div className="max-w-7xl mx-auto px-4 mt-8 mb-20 relative">
           <div className="flex justify-between items-end mb-6">
              <div><h2 className="text-2xl font-bold text-gray-900">Trending Near You 🔥</h2><p className="text-gray-500 text-sm">Popular in your area</p></div>
              <div className="flex gap-2">
                 <button onClick={() => scroll('slider-trending', 'left')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowLeft className="w-5 h-5"/></button>
                 <button onClick={() => scroll('slider-trending', 'right')} className="p-2 rounded-full bg-white border border-gray-100 hover:bg-gray-100 shadow-sm transition"><ArrowRight className="w-5 h-5"/></button>
              </div>
           </div>
           <div id="slider-trending" className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory hide-scrollbar scroll-smooth">
              {/* Combine DB items with Sample Items */}
              {(dbMedicines.length > 0 ? dbMedicines.slice(0, 5) : SLIDER_ITEMS.slice().reverse()).map((item) => (
                 <div key={item._id || item.id} className="min-w-[200px] md:min-w-[240px] snap-start bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => {setSelectedProduct(item); setPage('product')}}>
                    <div className="relative bg-gray-50 h-32 rounded-xl mb-4 flex items-center justify-center p-2">
                       <img src={item.image} alt={item.name} className="h-full object-contain mix-blend-multiply" />
                       <span className="absolute top-2 right-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">HOT</span>
                    </div>
                    <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                    <div className="flex justify-between items-center mt-2">
                       <span className="font-bold text-lg">₹{item.price}</span>
                       <button className="bg-blue-50 text-blue-600 p-1.5 rounded-lg hover:bg-blue-600 hover:text-white transition"><Plus className="w-4 h-4"/></button>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        <Footer setPage={setPage} />
      </div>
    );
  } // 👈 Closes "if (page === 'home')"

  // 🟢 SAFETY NET: If no page matches, show this instead of white screen
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Loading JetMed...</h1>
      <p className="text-gray-500 mb-8">If this takes too long, click below.</p>
      <button onClick={() => setPage('home')} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">Go to Home</button>
    </div>
  );

}; // 👈 Closes "const JetMedApp"

export default JetMedApp;