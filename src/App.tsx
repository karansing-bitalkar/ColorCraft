  import { Routes, Route } from 'react-router-dom';
  import Header from './components/layout/Header';
  import Footer from './components/layout/Footer';
  import Chatbot from './components/features/Chatbot';
  import Home from './pages/Home';
  import Products from './pages/Products';
  import ColorVisualizer from './pages/ColorVisualizer';
  import PaintCalculator from './pages/PaintCalculator';
  import ProductDetail from './pages/ProductDetail';
  import Cart from './pages/Cart';
  import Login from './pages/Login';
  import Register from './pages/Register';
  import OrderSuccess from './pages/OrderSuccess';
  import About from './pages/About';
  import Careers from './pages/Careers';
  import Press from './pages/Press';
  import Contact from './pages/Contact';
  import FAQ from './pages/FAQ';
  import Shipping from './pages/Shipping';
  import Returns from './pages/Returns';
  import InteriorPaintGuide from './pages/InteriorPaintGuide';
  import ExteriorPaintGuide from './pages/ExteriorPaintGuide';
  import ColorCombinations from './pages/ColorCombinations';
  import PaintFinishes from './pages/PaintFinishes';
  import PrivacyPolicy from './pages/PrivacyPolicy';
  import TermsConditions from './pages/TermsConditions';
  import RefundPolicy from './pages/RefundPolicy';

  export default function App() {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/color-visualizer" element={<ColorVisualizer />} />
            <Route path="/paint-calculator" element={<PaintCalculator />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            
            {/* Company */}
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            
            {/* Help */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/returns" element={<Returns />} />
            
            {/* Paint Guides */}
            <Route path="/interior-paint-guide" element={<InteriorPaintGuide />} />
            <Route path="/exterior-paint-guide" element={<ExteriorPaintGuide />} />
            <Route path="/color-combinations" element={<ColorCombinations />} />
            <Route path="/paint-finishes" element={<PaintFinishes />} />
            
            {/* Legal */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    );
  }
