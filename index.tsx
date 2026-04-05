import { useState } from "react";
import { Phone, Truck, Shield, Clock, CheckCircle, Flame, Menu, X } from "lucide-react";

export default function GinoLPGas() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("domestic");

  const cylinderSizes = [
    { size: "9KG", price: "Contact for pricing", bestFor: "Small households, apartments", emoji: "🏠" },
    { size: "19KG", price: "Contact for pricing", bestFor: "Medium families, restaurants", emoji: "🏘️" },
    { size: "48KG", price: "Contact for pricing", bestFor: "Large homes, commercial use", emoji: "🏢" },
  ];

  const features = [
    { icon: <Truck className="w-6 h-6" />, title: "Free Delivery", desc: "We bring your gas to your door at no extra cost" },
    { icon: <Shield className="w-6 h-6" />, title: "Registered Installer", desc: "Certified for domestic & commercial LPG installation" },
    { icon: <Clock className="w-6 h-6" />, title: "Fastest Service", desc: "Quick response and reliable delivery times" },
    { icon: <CheckCircle className="w-6 h-6" />, title: "Weight Guaranteed", desc: "Every cylinder is weighed and verified for accuracy" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans" style={{ fontFamily: "SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <title>Gino LP Gas | LPG Delivery Westville</title>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#e5edf5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0066cc] rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-light text-[#061b31] tracking-tight">Gino LP Gas</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm text-[#64748d] hover:text-[#061b31] transition-colors">Services</a>
              <a href="#cylinders" className="text-sm text-[#64748d] hover:text-[#061b31] transition-colors">Cylinders</a>
              <a href="#about" className="text-sm text-[#64748d] hover:text-[#061b31] transition-colors">About</a>
              <a href="#contact" className="px-4 py-2 bg-[#0066cc] text-white text-sm rounded hover:bg-[#0052a3] transition-colors">
                Order Now
              </a>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#061b31]" /> : <Menu className="w-6 h-6 text-[#061b31]" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#e5edf5] px-4 py-4">
            <a href="#services" className="block py-2 text-[#64748d]">Services</a>
            <a href="#cylinders" className="block py-2 text-[#64748d]">Cylinders</a>
            <a href="#about" className="block py-2 text-[#64748d]">About</a>
            <a href="#contact" className="block py-2 text-[#0066cc] font-medium">Order Now</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066cc]/10 text-[#0066cc] text-sm">
                <Shield className="w-4 h-4" />
                <span>Registered LPG Installer</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#061b31] leading-tight" style={{ letterSpacing: "-0.02em" }}>
                Cleaner. Safer. Faster.
              </h1>
              
              <p className="text-lg text-[#64748d] leading-relaxed max-w-lg">
                Professional LPG gas delivery for your home and business. 
                Save up to 50% on your electrical bill with reliable gas solutions.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#contact" className="px-6 py-3 bg-[#0066cc] text-white rounded-lg hover:bg-[#0052a3] transition-all shadow-lg shadow-[#0066cc]/25">
                  Order Gas Now
                </a>
                <a href="#cylinders" className="px-6 py-3 border border-[#e5edf5] text-[#061b31] rounded-lg hover:bg-[#f8fafc] transition-all">
                  View Cylinder Sizes
                </a>
              </div>

              <div className="flex items-center gap-6 pt-6 text-sm text-[#64748d]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#15be53]" />
                  <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#15be53]" />
                  <span>Weight Guaranteed</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/images/gino-hero.png" 
                alt="LPG Gas Cylinders" 
                className="rounded-2xl shadow-2xl shadow-[rgba(50,50,93,0.25)] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-[#061b31] mb-4" style={{ letterSpacing: "-0.02em" }}>
              Why Choose Gino LP Gas?
            </h2>
            <p className="text-[#64748d] max-w-2xl mx-auto">
              We deliver more than just gas cylinders — we deliver peace of mind with every order.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div 
                key={i}
                className="p-6 rounded-xl border border-[#e5edf5] bg-white hover:shadow-lg hover:shadow-[rgba(50,50,93,0.15)] transition-all group"
              >
                <div className="w-12 h-12 bg-[#0066cc]/10 rounded-lg flex items-center justify-center mb-4 text-[#0066cc] group-hover:bg-[#0066cc] group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium text-[#061b31] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#64748d]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cylinder Sizes Section */}
      <section id="cylinders" className="py-20 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-[#061b31] mb-4" style={{ letterSpacing: "-0.02em" }}>
              Cylinder Sizes Available
            </h2>
            <p className="text-[#64748d]">
              Choose the perfect size for your needs. All cylinders come with free home delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {cylinderSizes.map((cylinder, i) => (
              <div 
                key={i}
                className="bg-white rounded-xl border border-[#e5edf5] p-6 text-center hover:shadow-xl hover:shadow-[rgba(50,50,93,0.2)] transition-all"
              >
                <div className="text-4xl mb-4">{cylinder.emoji}</div>
                <h3 className="text-2xl font-light text-[#061b31] mb-2">{cylinder.size}</h3>
                <p className="text-[#64748d] text-sm mb-4">{cylinder.bestFor}</p>
                <div className="inline-block px-4 py-2 bg-[#0066cc]/10 text-[#0066cc] rounded-lg text-sm font-medium">
                  {cylinder.price}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-[#e5edf5] overflow-hidden">
            <div className="flex border-b border-[#e5edf5]">
              <button 
                className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${activeTab === "domestic" ? "text-[#0066cc] border-b-2 border-[#0066cc]" : "text-[#64748d] hover:text-[#061b31]"}`}
                onClick={() => setActiveTab("domestic")}
              >
                Domestic
              </button>
              <button 
                className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${activeTab === "commercial" ? "text-[#0066cc] border-b-2 border-[#0066cc]" : "text-[#64748d] hover:text-[#061b31]"}`}
                onClick={() => setActiveTab("commercial")}
              >
                Commercial
              </button>
            </div>
            <div className="p-8">
              {activeTab === "domestic" ? (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#061b31]">Home Gas Solutions</h4>
                  <p className="text-[#64748d]">
                    Perfect for cooking, heating water, and powering your home appliances. 
                    Our registered installers ensure safe, compliant setup for your family.
                  </p>
                  <ul className="space-y-2 text-sm text-[#64748d]">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> Safe installation for homes and apartments</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> Regular safety inspections available</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> 9KG and 19KG recommended for households</li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-[#061b31]">Business Gas Solutions</h4>
                  <p className="text-[#64748d]">
                    Reliable gas supply for restaurants, hotels, factories, and commercial operations. 
                    Bulk pricing and scheduled deliveries available.
                  </p>
                  <ul className="space-y-2 text-sm text-[#64748d]">
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> 19KG and 48KG for commercial use</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> Bulk order discounts</li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#15be53]" /> Scheduled delivery service</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="/images/gino-delivery.png" 
                alt="Gas Delivery Service" 
                className="rounded-2xl shadow-2xl shadow-[rgba(50,50,93,0.25)] w-full"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl font-light text-[#061b31]" style={{ letterSpacing: "-0.02em" }}>
                You Ring, We Bring
              </h2>
              <p className="text-[#64748d] leading-relaxed">
                Our fleet is ready to deliver gas cylinders directly to your door. 
                With our &quot;You Ring, We Bring&quot; promise, getting your gas has never been easier.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#0066cc]/10 rounded-lg flex items-center justify-center text-[#0066cc]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#061b31]">Call or WhatsApp</h4>
                    <p className="text-sm text-[#64748d]">Contact us and place your order</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#0066cc]/10 rounded-lg flex items-center justify-center text-[#0066cc]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#061b31]">Fast Delivery</h4>
                    <p className="text-sm text-[#64748d]">We deliver to your location quickly</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#0066cc]/10 rounded-lg flex items-center justify-center text-[#0066cc]">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#061b31]">Verified Weight</h4>
                    <p className="text-sm text-[#64748d]">Every cylinder weighed and guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#061b31]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              Ready to Order?
            </h2>
            <p className="text-white/70 max-w-xl mx-auto">
              Contact us today for fast, reliable gas delivery. We&apos;re just a phone call away.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <a 
              href="tel:0835137468" 
              className="flex items-center justify-center gap-4 p-6 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-all group"
            >
              <div className="w-12 h-12 bg-[#0066cc] rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white/60 text-sm">Call or WhatsApp</p>
                <p className="text-white text-xl font-light">083 513 7468</p>
              </div>
            </a>
            
            <a 
              href="tel:0631869208" 
              className="flex items-center justify-center gap-4 p-6 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-all group"
            >
              <div className="w-12 h-12 bg-[#0066cc] rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white/60 text-sm">Alternative Number</p>
                <p className="text-white text-xl font-light">063 186 9208</p>
              </div>
            </a>
          </div>

          <div className="mt-12 text-center">
            <p className="text-white/50 text-sm">
              Save up to 50% on your electrical bill • Free Home Delivery • Weight Guaranteed
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#0a2540] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0066cc] rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-white/80 font-light">Gino LP Gas</span>
            </div>
            <p className="text-white/50 text-sm">
              Registered Installer for Domestic & Commercial LPG
            </p>
            <p className="text-white/40 text-xs">
              © 2026 Gino LP Gas. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
