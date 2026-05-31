import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Smartphone, 
  ShoppingCart, 
  MenuSquare, 
  Layers, 
  Download, 
  PlayCircle,
  Menu,
  X,
  ChevronRight,
  BrainCircuit,
  MousePointer2,
  Book,
  Box,
  Layout,
  LayoutTemplate,
  MessageCircle,
  Phone
} from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'تطوير المواقع',
    description: 'بناء مواقع تعريفية وتجارية سريعة ومتجاوبة بأحدث التقنيات لضمان أفضل تجربة مستخدم لعملائك.',
    price: 'يبدأ من 500$',
  },
  {
    icon: Smartphone,
    title: 'تطوير التطبيقات',
    description: 'تطبيقات هواتف ذكية (iOS & Android) أصلية أو هجينة تلبي احتياجات سوق العمل وتدعم نمو مشروعك.',
    price: 'يبدأ من 1200$',
  },
  {
    icon: ShoppingCart,
    title: 'المتاجر الإلكترونية',
    description: 'منصات تجارة إلكترونية متكاملة مع بوابات الدفع وإدارة المخزون لزيادة مبيعاتك وتوسيع نطاق عملك.',
    price: 'يبدأ من 800$',
  },
  {
    icon: MenuSquare,
    title: 'المنيو الإلكتروني',
    description: 'قوائم طعام رقمية ذكية للمطاعم والمقاهي (QR Code) سهلة التحديث وتدعم الطلب المباشر.',
    price: 'يبدأ من 150$',
  }
];

type Product = {
  id: string;
  icon: any;
  title: string;
  category: string;
  description: string;
  price: number;
  priceStr: string;
  image: string;
};

const digitalProducts: Product[] = [
  {
    id: 'p1',
    icon: Layers,
    title: 'قالب المتجر الذكي',
    category: 'قوالب برمجية',
    description: 'قالب لتطبيق متجر إلكتروني مبني بـ React و Tailwind جاهز للربط مع أي واجهة برمجية.',
    price: 49,
    priceStr: '49$',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    icon: Download,
    title: 'إضافة السيو',
    category: 'إضافات',
    description: 'سكريبت متقدم لتحليل وتحسين الصفحات لمحركات البحث بشكل آلي.',
    price: 29,
    priceStr: '29$',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    icon: PlayCircle,
    title: 'دورة اتقان الواجهات',
    category: 'دورات تعليمية',
    description: 'أكثر من 20 ساعة مسجلة لاحتراف بناء واجهات المستخدم المتقدمة.',
    price: 99,
    priceStr: '99$',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p4',
    icon: Box,
    title: 'نظام إدارة المخزون',
    category: 'سكربتات',
    description: 'سكربت متكامل لإدارة المخازن والمبيعات بواجهة عصرية.',
    price: 149,
    priceStr: '149$',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c508b0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p5',
    icon: Layout,
    title: 'قالب لوحة التحكم',
    category: 'قوالب برمجية',
    description: 'لوحة تحكم إدارية بتصميم جذاب تدعم الوضع الليلي والنهاري.',
    price: 39,
    priceStr: '39$',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p6',
    icon: Smartphone,
    title: 'تطبيق المطعم',
    category: 'قوالب تطبيقات',
    description: 'تطبيق طلبات طعام جاهز للاستخدام والتخصيص مبني بـ React Native.',
    price: 89,
    priceStr: '89$',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p7',
    icon: LayoutTemplate,
    title: 'صفحة هبوط تسويقية',
    category: 'قوالب مواقع',
    description: 'صفحة هبوط مصممة لزيادة معدل التحويل والمبيعات.',
    price: 19,
    priceStr: '19$',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p8',
    icon: Book,
    title: 'دليل المستقل',
    category: 'كتب الكترونية',
    description: 'كتاب شامل لبناء مسيرتك المهنية كعمل حر على الإنترنت.',
    price: 15,
    priceStr: '15$',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p9',
    icon: Code,
    title: 'حزمة المطور',
    category: 'أدوات',
    description: 'مجموعة مكونات برمجية جاهزة لتسريع بناء مشاريعك.',
    price: 59,
    priceStr: '59$',
    image: 'https://images.unsplash.com/photo-1607799279861-4dddf085b46b?auto=format&fit=crop&q=80&w=800'
  }
];

// Glassy Red Icon Wrapper
const GlassyRedIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 bg-red-600/30 backdrop-blur-xl border border-red-500/50 shadow-[0_8px_32px_rgba(220,38,38,0.4)]">
    <div className="text-red-600 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
      {children}
    </div>
  </div>
);

const demoLinks = [
  { title: 'أكواد مجانا', url: 'https://volt-code.lovable.app', icon: <Code className="w-8 h-8" /> },
  { title: 'متجر', url: 'https://saw-ai.lovable.app', icon: <ShoppingCart className="w-8 h-8" /> },
  { title: 'منيو', url: 'https://volt-menu.lovable.app', icon: <MenuSquare className="w-8 h-8" /> },
  { title: 'مشروع GXR9', url: 'https://gxr9.lovable.app', icon: <LayoutTemplate className="w-8 h-8" /> },
  { title: 'منيو الكتروني', url: 'https://volt-menu.lovable.app', icon: <Layout className="w-8 h-8" /> }
];

function TryBeforeBuyView({ setView }: { setView: (v: string) => void }) {
  return (
    <div className="py-24 bg-[#111] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
          <div className="text-right flex-1">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">تجربة قبل الشراء</h2>
            <p className="text-slate-400 text-lg">مجموعة من المشاريع الحية التي يمكنك تجربتها قبل طلب مشروعك الخاص.</p>
          </div>
          <button onClick={() => setView('home')} className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-colors w-fit border-2 border-transparent md:order-first">
            العودة للرئيسية
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {demoLinks.map((link, i) => (
            <motion.a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-black border-2 border-white/20 p-8 rounded-3xl hover:border-orange-500 group transition-colors flex flex-col items-center justify-center text-center gap-6"
            >
              <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                {link.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{link.title}</h3>
                <span className="text-sm font-medium text-slate-400 bg-white/5 px-4 py-1.5 rounded-full ring-1 ring-white/10 group-hover:ring-orange-500/50 group-hover:text-orange-400 transition-all">
                  اضغط للتجربة
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectRequestView({ setView }: { setView: (v: string) => void }) {
  const [type, setType] = useState('service');
  
  return (
    <div className="py-24 bg-orange-500 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         className="bg-white w-full rounded-[2rem] border-4 border-black shadow-2xl overflow-hidden p-6 sm:p-10 relative"
       >
          <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-slate-100">
            <h2 className="text-4xl font-black text-black">اطلب مشروعك</h2>
            <button onClick={() => setView('home')} className="bg-black text-white px-6 py-3 rounded-xl font-bold border-2 border-white hover:bg-orange-500 transition-colors">
              العودة للرئيسية
            </button>
          </div>
          
          <form className="space-y-6 text-right" dir="rtl" onSubmit={(e) => e.preventDefault()} id="project-form">
             <div>
               <label className="block text-black font-bold mb-2 text-lg">الاسم الكريم <span className="text-red-500">*</span></label>
               <input required id="req-name" type="text" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 text-lg" placeholder="أدخل اسمك" />
             </div>
             <div>
               <label className="block text-black font-bold mb-2 text-lg">رقم الهاتف <span className="text-red-500">*</span></label>
               <input required id="req-phone" dir="ltr" type="tel" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 text-right text-lg" placeholder="+964..." />
             </div>
             <div>
               <label className="block text-black font-bold mb-2 text-lg">الإيميل <span className="text-slate-400 font-normal">(اختياري)</span></label>
               <input id="req-email" dir="ltr" type="email" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 text-right text-lg" placeholder="example@gmail.com" />
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                 <label className="block text-black font-bold mb-2 text-lg">نوع الطلب <span className="text-red-500">*</span></label>
                 <select value={type} onChange={e => setType(e.target.value)} id="req-type" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 text-lg">
                   <option value="service">خدمات</option>
                   <option value="product">منتجات</option>
                 </select>
               </div>
               <div>
                 <label className="block text-black font-bold mb-2 text-lg">اختر {type === 'service' ? 'الخدمة' : 'المنتج'} <span className="text-red-500">*</span></label>
                 <select required id="req-item" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 text-lg">
                   <option value="">-- اختر --</option>
                   {type === 'service' ? (
                      services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)
                   ) : (
                      digitalProducts.map(p => <option key={p.id} value={p.title}>{p.title}</option>)
                   )}
                 </select>
               </div>
             </div>

             <div>
               <label className="block text-black font-bold mb-2 text-lg">وصف مشروعك <span className="text-red-500">*</span></label>
               <textarea required id="req-desc" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-4 font-bold focus:outline-none focus:border-orange-500 resize-none h-32 text-lg" placeholder="تفاصيل المشروع..."></textarea>
             </div>
             
             <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t-2 border-slate-100">
               <button 
                  type="button"
                  onClick={() => {
                    const form = document.getElementById('project-form') as HTMLFormElement;
                    if(!form.checkValidity()) {
                      form.reportValidity();
                      return;
                    }
                    const name = (document.getElementById('req-name') as HTMLInputElement).value;
                    const phone = (document.getElementById('req-phone') as HTMLInputElement).value;
                    const email = (document.getElementById('req-email') as HTMLInputElement).value;
                    const itemType = (document.getElementById('req-type') as HTMLSelectElement).value;
                    const item = (document.getElementById('req-item') as HTMLSelectElement).value;
                    const desc = (document.getElementById('req-desc') as HTMLTextAreaElement).value;
                    
                    let text = `طلب مشروع جديد\n\n`;
                    text += `الاسم: ${name}\n`;
                    text += `رقم الهاتف: ${phone}\n`;
                    if (email) text += `الإيميل: ${email}\n`;
                    text += `النوع: ${itemType === 'service' ? 'خدمة' : 'منتج'}\n`;
                    text += `الطلب المحدد: ${item}\n`;
                    text += `الوصف:\n${desc}`;
        
                    const url = `mailto:voltmenu@gmail.com?subject=${encodeURIComponent('طلب مشروع جديد - ' + name)}&body=${encodeURIComponent(text)}`;
                    window.location.href = url;
                  }}
                  className="w-full bg-black hover:bg-orange-500 text-white py-4 rounded-xl font-black text-xl border-2 border-black transition-all flex items-center justify-center gap-2"
               >
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  إرسال عبر الإيميل
               </button>
               <button 
                  type="button"
                  onClick={() => {
                    const form = document.getElementById('project-form') as HTMLFormElement;
                    if(!form.checkValidity()) {
                      form.reportValidity();
                      return;
                    }
                    const name = (document.getElementById('req-name') as HTMLInputElement).value;
                    const phone = (document.getElementById('req-phone') as HTMLInputElement).value;
                    const email = (document.getElementById('req-email') as HTMLInputElement).value;
                    const itemType = (document.getElementById('req-type') as HTMLSelectElement).value;
                    const item = (document.getElementById('req-item') as HTMLSelectElement).value;
                    const desc = (document.getElementById('req-desc') as HTMLTextAreaElement).value;
                    
                    let text = `🚀 *طلب مشروع جديد*\n\n`;
                    text += `👤 *الاسم:* ${name}\n`;
                    text += `📱 *رقم الهاتف:* ${phone}\n`;
                    if(email) text += `📧 *الإيميل:* ${email}\n`;
                    text += `🏷️ *النوع:* ${itemType === 'service' ? 'خدمة' : 'منتج'}\n`;
                    text += `🎯 *الطلب المحدد:* ${item}\n`;
                    text += `📝 *الوصف:*\n${desc}`;
        
                    const url = `https://wa.me/9647881054569?text=${encodeURIComponent(text)}`;
                    window.open(url, '_blank');
                  }}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-black text-xl border-2 border-black transition-all flex items-center justify-center gap-2"
               >
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  إرسال عبر واتساب
               </button>
             </div>
          </form>
       </motion.div>
      </div>
    </div>
  );
}

function Header({ setView, cartCount }: { setView: (view: string) => void, cartCount: number }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactMenuOpen, setContactMenuOpen] = useState(false);
  const [tiktokMenuOpen, setTiktokMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b-2 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <img src="https://i.ibb.co/S4y736mz/IMG-567.jpg" alt="شعار فريق فولت" className="w-10 h-10 rounded-xl object-cover border border-white" />
            <span className="text-2xl font-extrabold text-white">فريق <span className="text-white font-medium">فولت</span></span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => { setView('home'); setTimeout(() => window.location.hash = '#services', 10); }} className="text-sm font-bold text-black bg-white hover:bg-orange-500 hover:text-white border-2 border-white transition-colors px-4 py-1.5 rounded-full">الخدمات</button>
            <button onClick={() => { setView('home'); setTimeout(() => window.location.hash = '#products', 10); }} className="text-sm font-bold text-black bg-white hover:bg-orange-500 hover:text-white border-2 border-white transition-colors px-4 py-1.5 rounded-full">المنتجات الرقمية</button>
            <button onClick={() => setView('tryBeforeBuy')} className="text-sm font-bold text-black bg-white hover:bg-orange-500 hover:text-white border-2 border-white transition-colors px-4 py-1.5 rounded-full">تجربة قبل الشراء</button>
            <button onClick={() => { setView('home'); setTimeout(() => window.location.hash = '#about', 10); }} className="text-sm font-bold text-black bg-white hover:bg-orange-500 hover:text-white border-2 border-white transition-colors px-4 py-1.5 rounded-full">من نحن</button>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button 
                onClick={() => {
                  setContactMenuOpen(!contactMenuOpen);
                  setTiktokMenuOpen(false);
                }} 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-green-500 text-white rounded-full flex items-center justify-center border border-white shadow-lg hover:scale-110 transition-transform" 
                title="واتساب"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </button>

              {contactMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="absolute top-12 left-0 w-64 bg-white border-2 border-black rounded-2xl shadow-xl p-3 flex flex-col gap-3 z-[100]"
                >
                  <div className="bg-slate-100 p-3 rounded-xl border border-black transition-colors hover:bg-orange-50">
                    <span className="block text-black font-bold text-sm mb-2 text-right">تواصل مباشر</span>
                    <div className="flex items-center justify-end gap-2 mb-3">
                       <span className="font-bold text-orange-600 dir-ltr text-right text-sm">+964 788 105 4569</span>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <a href="tel:+9647881054569" className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                        <Phone className="w-4 h-4" />
                      </a>
                      <a href="https://wa.me/9647881054569" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <div className="bg-slate-100 p-3 rounded-xl border border-black transition-colors hover:bg-orange-50">
                    <span className="block text-black font-bold text-sm mb-2 text-right">الدعم الفني والاستفسار</span>
                    <div className="flex items-center justify-end gap-2 mb-3">
                       <span className="font-bold text-orange-600 dir-ltr text-right text-sm">+964 776 852 2316</span>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <a href="tel:+9647768522316" className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                        <Phone className="w-4 h-4" />
                      </a>
                      <a href="https://wa.me/9647768522316" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            <div className="relative">
              <button 
                onClick={() => {
                  setTiktokMenuOpen(!tiktokMenuOpen);
                  setContactMenuOpen(false);
                }} 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-black text-white rounded-full flex items-center justify-center border border-white shadow-lg hover:scale-110 transition-transform" 
                title="تيك توك"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 text-white">
                   <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                </svg>
              </button>

              {tiktokMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="absolute top-12 left-0 sm:-left-10 w-48 sm:w-56 bg-white border-2 border-black rounded-2xl shadow-xl p-3 flex flex-col gap-3 z-[100]"
                >
                  <div className="bg-slate-100 p-3 rounded-xl border border-black transition-colors hover:bg-orange-50">
                    <span className="block text-black font-bold text-sm mb-2 text-right">حساب المدير</span>
                    <div className="flex gap-2 justify-end">
                      <a href="https://tiktok.com/@voltteam" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-black text-white hover:bg-orange-500 transition-colors border border-transparent w-full font-bold">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                        </svg>
                        <span dir="ltr" className="text-sm">@voltteam</span>
                      </a>
                    </div>
                  </div>

                  <div className="bg-slate-100 p-3 rounded-xl border border-black transition-colors hover:bg-orange-50">
                    <span className="block text-black font-bold text-sm mb-2 text-right">حساب افلام</span>
                    <div className="flex gap-2 justify-end">
                      <a href="https://tiktok.com/@voltstyle3" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-black text-white hover:bg-orange-500 transition-colors border border-transparent w-full font-bold">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                        </svg>
                        <span dir="ltr" className="text-sm">@voltstyle3</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            <button onClick={() => setView('cart')} className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-500 text-white rounded-full flex items-center justify-center border border-white shadow-lg hover:scale-110 transition-transform relative" title="السلة">
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button onClick={() => setView('requestProject')} className="hidden lg:block bg-white hover:bg-orange-500 hover:text-white text-black border-2 border-white px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap mr-2">
              اطلب مشروعك
            </button>

            <button 
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 text-white bg-black flex items-center justify-center rounded-full border border-white hover:scale-110 transition-transform shadow-lg mr-1 sm:mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

          {mobileMenuOpen && (
        <div className="md:hidden bg-black border-b-2 border-white px-4 py-6 space-y-4">
          <button onClick={() => { setView('home'); setMobileMenuOpen(false); setTimeout(() => window.location.hash = '#services', 10); }} className="w-full text-center text-lg font-bold text-black bg-white py-2 rounded-lg block">الخدمات</button>
          <button onClick={() => { setView('home'); setMobileMenuOpen(false); setTimeout(() => window.location.hash = '#products', 10); }} className="w-full text-center text-lg font-bold text-black bg-white py-2 rounded-lg block">المنتجات الرقمية</button>
          <button onClick={() => { setView('tryBeforeBuy'); setMobileMenuOpen(false); }} className="w-full text-center text-lg font-bold text-black bg-white py-2 rounded-lg block">تجربة قبل الشراء</button>
          <button onClick={() => { setView('requestProject'); setMobileMenuOpen(false); }} className="w-full bg-orange-500 text-white border-2 border-white px-5 py-3 rounded-lg text-lg font-bold mt-4 hover:bg-white hover:text-black transition-colors">
            اطلب مشروعك
          </button>
        </div>
      )}
    </header>
  );
}

function Hero({ setView }: { setView: (view: string) => void }) {
  return (
    <section className="relative pt-16 pb-32 overflow-hidden bg-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-12 w-full max-w-4xl mx-auto overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl transition-colors hover:border-black">
             <img src="https://i.ibb.co/4RmnmLz1/IMG-668.png" alt="فريق فولت" className="w-full h-auto block" />
          </div>
          
          <span className="inline-block py-1.5 px-4 rounded-full bg-black text-white font-bold text-sm mb-6 border-2 border-white">
            الوجهة الأولى للحلول البرمجية
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.3] mb-6 drop-shadow-md">
            ارتقِ بعملك الرقمي إلى <span className="text-black bg-white px-2 leading-relaxed inline-block rounded-xl">مستويات جديدة</span>
          </h1>
          <p className="text-lg md:text-xl text-black font-bold mb-10 leading-relaxed max-w-2xl mx-auto bg-white/90 p-4 rounded-xl border-2 border-black">
            نقدم لك أفضل الخدمات والمنتجات الرقمية لبناء وتطوير مشروعك باحترافية عالية. من تطبيقات الجوال إلى المتاجر الإلكترونية المتكاملة.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-black hover:bg-white hover:text-black text-white border-4 border-black hover:border-black px-10 py-4 rounded-2xl font-bold text-xl transition-all shadow-xl">
              استكشف الخدمات
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-black hover:text-white text-black border-4 border-black px-10 py-4 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-2 shadow-xl">
              تصفح المنتجات
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
          </div>
          <div className="mt-8 flex justify-center">
            <button onClick={() => setView('browseAll')} className="bg-red-600 hover:bg-red-700 text-white border-4 border-white hover:border-black px-12 py-5 rounded-full font-black text-2xl transition-all flex items-center justify-center gap-3 shadow-2xl transform hover:scale-105">
              <Layers className="w-8 h-8 drop-shadow-md" />
              تصفح الكل
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 bg-black border-y-4 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">خدمات التطوير البرمجي</h2>
          <p className="text-xl text-black font-bold max-w-2xl mx-auto bg-white inline-block px-6 py-2 rounded-xl">
            حلول متكاملة مصممة خصيصاً لتلبية احتياجات عملك.
          </p>
        </motion.div>

        <div className="flex overflow-x-auto gap-6 sm:gap-8 pb-12 pt-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-2 cursor-grab active:cursor-grabbing">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="shrink-0 w-[85vw] sm:w-[340px] snap-center bg-orange-500 border-4 border-white p-8 rounded-[2rem] hover:scale-105 transition-transform group shadow-2xl relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              
              <GlassyRedIcon>
                <service.icon className="w-8 h-8" />
              </GlassyRedIcon>
              
              <h3 className="text-2xl font-black text-black mb-4 bg-white inline-block px-3 py-1 rounded-lg border-2 border-black w-max">{service.title}</h3>
              <p className="text-white font-bold mb-8 leading-relaxed text-lg drop-shadow flex-1">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-6 border-t-2 border-white/50 mt-auto">
                <span className="text-sm font-black text-black bg-white px-2 py-1 rounded">التكلفة المتوقعة</span>
                <span className="font-black text-white text-xl drop-shadow-md">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products({ addToCart }: { addToCart: (p: Product) => void }) {
  return (
    <section id="products" className="py-24 bg-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">المنتجات الرقمية الجاهزة</h2>
            <p className="text-xl text-black font-bold max-w-2xl bg-white inline-block px-6 py-2 rounded-xl border-2 border-black">
              قوالب، إضافات، وكورسات تعليمية لزيادة إنتاجيتك.
            </p>
          </div>
          <button className="bg-black text-white hover:bg-white hover:text-black px-8 py-4 rounded-2xl border-4 border-black font-bold flex items-center gap-2 transition-all shrink-0 text-lg shadow-xl">
            عرض كل المنتجات
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
        </motion.div>

        <div className="grid grid-rows-3 grid-flow-col auto-cols-[85vw] sm:auto-cols-[340px] gap-6 sm:gap-8 pb-12 pt-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-2 overflow-x-auto cursor-grab active:cursor-grabbing">
          {digitalProducts.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
              className="snap-center w-full bg-black rounded-[2rem] overflow-hidden border-4 border-white hover:shadow-2xl transition-all flex flex-col group relative"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-white">
                <div className="absolute inset-0 bg-red-600/30 mix-blend-multiply group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-orange-500 text-white border-2 border-white text-sm font-black px-4 py-2 rounded-xl shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col relative z-20">
                <h3 className="text-2xl font-black text-black bg-white inline-block px-3 py-1 rounded-lg border-2 border-black mb-4 w-max">{product.title}</h3>
                <p className="text-white font-bold mb-8 flex-1 text-base leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto bg-white/10 p-4 rounded-2xl border border-white/20">
                  <span className="text-3xl font-black text-white">{product.priceStr}</span>
                  <button onClick={() => addToCart(product)} className="bg-orange-500 hover:bg-white hover:text-black border-2 border-white text-white px-6 py-3 rounded-xl font-black text-sm transition-colors flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    إضافة للسلة
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white py-16 border-t-8 border-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <img src="https://i.ibb.co/S4y736mz/IMG-567.jpg" alt="شعار فريق فولت" className="w-12 h-12 rounded-2xl object-cover border border-white" />
              <span className="text-3xl font-black text-white">فريق <span className="font-normal">فولت</span></span>
            </div>
            <p className="text-base leading-relaxed max-w-sm font-bold text-white/80 bg-white/5 p-4 rounded-2xl border border-white/10">
              شريكك التقني الموثوق لبناء وتطوير المشاريع الرقمية. نحن نجمع بين التصميم الجريء والأداء القوي.
            </p>
          </div>
          <div>
            <h4 className="text-black bg-orange-500 font-black mb-6 inline-block px-3 py-1 rounded-lg border-2 border-white text-lg">روابط سريعة</h4>
            <ul className="space-y-4 text-base font-bold">
              <li><a href="#" className="hover:text-orange-500 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-orange-500" /> الرئيسية</a></li>
              <li><a href="#services" className="hover:text-orange-500 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-orange-500" /> خدماتنا</a></li>
              <li><a href="#products" className="hover:text-orange-500 transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-orange-500" /> المنتجات الرقمية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-black bg-orange-500 font-black mb-6 inline-block px-3 py-1 rounded-lg border-2 border-white text-lg">تواصل معنا</h4>
            <ul className="space-y-4 text-base font-bold">
              <li className="flex items-center gap-2"><span className="text-orange-500">@</span> voltmenu@gmail.com</li>
              <li className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-white/80">اتصال مباشر:</span> 
                  <span className="text-orange-500" dir="ltr">+964 788 105 4569</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-white/80">دعم فني واستشارة:</span> 
                  <span className="text-orange-500" dir="ltr">+964 776 852 2316</span>
                </div>
              </li>
              <li className="flex items-start gap-2 text-white/80"><span className="text-orange-500 mt-1">📍</span> فريلانسر عبر انترنت</li>
            </ul>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-8 border-t-2 border-white/20 text-center"
        >
          <p className="font-bold text-white/60">© {new Date().getFullYear()} فريق فولت - جميع الحقوق محفوظة.</p>
        </motion.div>
      </div>
    </footer>
  );
}

function BrowseAll() {
  const [activeTab, setActiveTab] = useState<'services' | 'products'>('services');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const browseServices = [
    {
      id: 'web',
      title: 'تطوير مواقع',
      icon: Code,
      items: [
        { name: 'تطوير برمجة', icon: Code, price: '500$' },
        { name: 'تطوير بالذكاء الاصطناعي', icon: BrainCircuit, price: '300$' }
      ]
    },
    {
      id: 'apps',
      title: 'تطوير تطبيقات',
      icon: Smartphone,
      items: [
        { name: 'تطوير برمجة', icon: Code, price: '1200$' },
        { name: 'تطوير بالسحب والافلات', icon: MousePointer2, price: '800$' },
        { name: 'تطوير بالذكاء الاصطناعي', icon: BrainCircuit, price: '600$' }
      ]
    },
    {
      id: 'stores',
      title: 'تطوير متاجر',
      icon: ShoppingCart,
      items: [
        { name: 'تطوير برمجة', icon: Code, price: '1000$' },
        { name: 'تطوير بالذكاء الاصطناعي', icon: BrainCircuit, price: '500$' },
        { name: 'تطوير بالسحب والافلات', icon: MousePointer2, price: '450$' }
      ]
    },
    {
      id: 'menu',
      title: 'تطوير منيو',
      icon: MenuSquare,
      items: [
        { name: 'تطوير برمجة', icon: Code, price: '200$' },
        { name: 'تطوير الذكاء الاصطناعي', icon: BrainCircuit, price: '100$' }
      ]
    }
  ];

  const browseProducts = [
    { title: 'مبيعات', icon: ShoppingCart },
    { title: 'كتب الكترونية', icon: Book },
    { title: 'قوالب تطبيقات', icon: Smartphone },
    { title: 'قوالب منتجات', icon: Box },
    { title: 'قوالب مواقع', icon: Layout },
    { title: 'قوالب صفحة هبوط شخصية', icon: LayoutTemplate }
  ];

  const serviceCategories = [
    { id: 'all', name: 'الكل', icon: Layers },
    { id: 'web', name: 'تطوير مواقع', icon: Code },
    { id: 'apps', name: 'تطوير تطبيقات', icon: Smartphone },
    { id: 'stores', name: 'تطوير متاجر', icon: ShoppingCart },
    { id: 'menu', name: 'تطوير منيو', icon: MenuSquare }
  ];

  const filteredServices = activeCategory === 'all' 
    ? browseServices 
    : browseServices.filter(s => s.id === activeCategory);

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="py-16 bg-orange-500 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-center mb-10">
          <div className="flex gap-4">
            <button 
              onClick={() => { setActiveTab('services'); setActiveCategory('all'); }}
              className={`px-8 py-4 rounded-xl font-black text-2xl border-4 transition-colors shadow-xl ${activeTab === 'services' ? 'bg-black text-white border-white' : 'bg-white text-black border-black hover:bg-orange-100'}`}
            >
              خدماتنا
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={`px-8 py-4 rounded-xl font-black text-2xl border-4 transition-colors shadow-xl ${activeTab === 'products' ? 'bg-black text-white border-white' : 'bg-white text-black border-black hover:bg-orange-100'}`}
            >
              منتجاتنا
            </button>
          </div>
        </div>

        {activeTab === 'services' && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex overflow-x-auto gap-3 md:gap-6 mb-12 pb-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-2 cursor-grab active:cursor-grabbing"
          >
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-center shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full font-bold border-4 transition-all shadow-md ${activeCategory === cat.id ? 'bg-black text-white border-white scale-105' : 'bg-white text-black border-black hover:bg-orange-100'}`}
              >
                <cat.icon className="w-5 h-5 shrink-0" />
                <span>{cat.name}</span>
              </button>
            ))}
          </motion.div>
        )}

        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service, idx) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                key={service.id} 
                className="bg-black border-4 border-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                
                <div className="flex items-center gap-4 mb-8 relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-red-600/30 backdrop-blur-xl border border-red-500/50 shadow-[0_8px_32px_rgba(220,38,38,0.4)]">
                    <service.icon className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-3xl font-black text-white">{service.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex flex-col bg-white text-black p-4 rounded-xl border-4 border-black hover:border-orange-500 hover:scale-105 transition-all cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-sm">{item.name}</span>
                        <item.icon className="w-5 h-5 text-red-600 shrink-0 mr-2" />
                      </div>
                      <div className="mt-auto border-t-2 border-slate-100 pt-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">من</span>
                        <span className="text-lg font-black text-orange-600">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {browseProducts.map((product, idx) => (
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 key={idx}
                 className="bg-black border-4 border-white p-8 rounded-[2rem] shadow-2xl flex flex-col items-center text-center hover:border-orange-500 hover:scale-105 transition-all cursor-pointer"
               >
                 <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-red-600/30 backdrop-blur-xl border border-red-500/50 shadow-[0_8px_32px_rgba(220,38,38,0.4)] mb-6">
                    <product.icon className="w-10 h-10 text-red-500" />
                 </div>
                 <h3 className="text-2xl font-black text-white bg-white/10 px-4 py-3 border border-white/20 rounded-xl w-full">{product.title}</h3>
               </motion.div>
             ))}
          </div>
        )}

      </div>
    </motion.section>
  );
}



function CartView({ cartItems, updateQuantity, total, setView }: { cartItems: any[], updateQuantity: (id: string, d: number) => void, total: number, setView: (v: string) => void }) {
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div className="py-24 bg-orange-500 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-black text-white">سلة المشتريات</h2>
          <button onClick={() => setView('home')} className="bg-black text-white px-6 py-3 rounded-xl font-bold border-2 border-white hover:bg-white hover:text-black transition-colors">
            استمرار التسوق
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-black border-4 border-white p-12 rounded-[2rem] text-center shadow-2xl">
            <ShoppingCart className="w-20 h-20 text-white/50 mx-auto mb-6" />
            <h3 className="text-2xl font-black text-white mb-4">السلة فارغة حالياً</h3>
            <button onClick={() => setView('home')} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-black text-lg transition-colors border-2 border-white">
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {cartItems.map((item, idx) => (
              <div key={idx} className="bg-black border-4 border-white p-6 rounded-[2rem] flex flex-col md:flex-row items-center gap-6 shadow-xl">
                 <img src={item.product.image} alt={item.product.title} className="w-full md:w-32 h-32 object-cover rounded-xl border-2 border-white" />
                 <div className="flex-1 text-center md:text-right">
                   <h3 className="text-2xl font-black text-white mb-2">{item.product.title}</h3>
                   <span className="text-orange-500 font-black text-xl">{item.product.priceStr}</span>
                 </div>
                 <div className="flex items-center gap-4 bg-white/10 p-2 rounded-xl border border-white/20">
                   <button onClick={() => updateQuantity(item.product.id, -1)} className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center font-black text-xl hover:bg-orange-500 border-2 border-black transition-colors">-</button>
                   <span className="text-white font-black text-xl w-8 text-center">{item.quantity}</span>
                   <button onClick={() => updateQuantity(item.product.id, 1)} className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center font-black text-xl hover:bg-orange-500 border-2 border-black transition-colors">+</button>
                 </div>
                 <div className="text-white font-black text-2xl w-full md:w-auto text-center">
                   {item.product.price * item.quantity}$
                 </div>
              </div>
            ))}

            <div className="bg-white p-8 rounded-[2rem] border-4 border-black shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="text-center md:text-right">
                  <span className="text-black/60 font-bold text-lg block mb-1">المجموع الكلي</span>
                  <span className="text-black font-black text-5xl">{total}$</span>
               </div>
               <button onClick={() => setShowCheckout(true)} className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black text-2xl border-4 border-black hover:border-white transition-all shadow-xl w-full md:w-auto text-center">
                 إتمام الطلب
               </button>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <motion.div 
             initial={{ y: '100%' }}
             animate={{ y: 0 }}
             exit={{ y: '100%' }}
             className="bg-white w-full max-w-lg rounded-[2rem] border-4 border-black shadow-2xl overflow-hidden p-6 relative sm:rounded-[2rem] rounded-b-none"
           >
              <button onClick={() => setShowCheckout(false)} className="absolute top-4 left-4 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                 <X className="w-6 h-6" />
              </button>
              
              <h3 className="text-3xl font-black text-black mb-6 pr-12">بيانات الطلب</h3>
              
              <form onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = fd.get('name') as string;
                const phone = fd.get('phone') as string;
                const email = fd.get('email') as string;
                const desc = fd.get('desc') as string;
                
                let text = `🛍️ *طلب جديد من فريق فولت*\n\n`;
                text += `👤 *الاسم:* ${name}\n`;
                text += `📱 *الهاتف:* ${phone}\n`;
                if(email) text += `📧 *الايميل:* ${email}\n`;
                if(desc) text += `📝 *الوصف:* ${desc}\n`;
                text += `\n🛒 *المنتجات:*\n`;
                cartItems.forEach(item => {
                  text += `- ${item.product.title} (x${item.quantity}) = ${item.product.price * item.quantity}$\n`;
                });
                text += `\n💰 *المجموع الكلي:* ${total}$`;

                const url = `https://wa.me/9647881054569?text=${encodeURIComponent(text)}`;
                window.open(url, '_blank');
              }} className="space-y-4">
                 <div>
                   <label className="block text-black font-bold mb-2">الاسم الكريم <span className="text-red-500">*</span></label>
                   <input required name="name" type="text" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-orange-500 text-right" placeholder="أدخل اسمك" />
                 </div>
                 <div>
                   <label className="block text-black font-bold mb-2">رقم الهاتف <span className="text-red-500">*</span></label>
                   <input required name="phone" dir="ltr" type="tel" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-orange-500 text-right" placeholder="+964..." />
                 </div>
                 <div>
                   <label className="block text-black font-bold mb-2">الإيميل <span className="text-slate-400 font-normal">(اختياري)</span></label>
                   <input name="email" dir="ltr" type="email" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-orange-500 text-right" placeholder="example@gmail.com" />
                 </div>
                 <div>
                   <label className="block text-black font-bold mb-2">وصف أو ملاحظات <span className="text-slate-400 font-normal">(اختياري)</span></label>
                   <textarea name="desc" className="w-full bg-slate-100 border-2 border-black rounded-xl px-4 py-3 font-bold focus:outline-none focus:border-orange-500 resize-none h-24 text-right" placeholder="أي تفاصيل تود إضافتها..."></textarea>
                 </div>
                 <button type="submit" className="w-full bg-black hover:bg-orange-500 text-white py-4 rounded-xl font-black text-xl border-2 border-black transition-all mt-4">
                    إرسال الطلب عبر واتساب
                 </button>
              </form>
           </motion.div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [cartItems, setCartItems] = useState<{product: Product, quantity: number}[]>([]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.product.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-orange-500 selection:bg-black selection:text-white">
      <Header setView={setCurrentView} cartCount={cartCount} />
      <main className="flex-1">
        {currentView === 'home' ? (
          <>
            <Hero setView={setCurrentView} />
            <Services />
            <Products addToCart={addToCart} />
          </>
        ) : currentView === 'browseAll' ? (
          <BrowseAll />
        ) : currentView === 'cart' ? (
          <CartView cartItems={cartItems} updateQuantity={updateQuantity} total={cartTotal} setView={setCurrentView} />
        ) : currentView === 'requestProject' ? (
          <ProjectRequestView setView={setCurrentView} />
        ) : currentView === 'tryBeforeBuy' ? (
          <TryBeforeBuyView setView={setCurrentView} />
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
