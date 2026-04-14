import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  CheckCircle2, 
  Target, 
  Users, 
  UserCheck, 
  Trophy, 
  BarChart3, 
  MessageSquare, 
  ArrowRight,
  Menu,
  X,
  Plus,
  Minus,
  Star,
  Quote
} from 'lucide-react';

const App = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsFormOpen(false);
    }, 3000);
  };

  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="font-bold text-xl tracking-tight uppercase">English365</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#lo-trinh" className="hover:text-emerald-600 transition-colors">Lộ trình</a>
            <a href="#chuong-trinh" className="hover:text-emerald-600 transition-colors">Chương trình</a>
            <a href="#premium" className="text-slate-500 hover:text-emerald-600 transition-colors italic">For CEO/Founders</a>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              Làm bài test miễn phí
            </button>
          </div>
          <button 
            className="md:hidden text-slate-600 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full h-screen overflow-y-auto bg-white border-b border-slate-100 shadow-xl flex flex-col p-6 gap-6 z-50 animate-in slide-in-from-top-2 pb-32">
            <a href="#lo-trinh" onClick={() => setIsMobileMenuOpen(false)} className="font-medium text-lg hover:text-emerald-600">Lộ trình</a>
            <a href="#chuong-trinh" onClick={() => setIsMobileMenuOpen(false)} className="font-medium text-lg hover:text-emerald-600">Chương trình</a>
            <a href="#premium" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 font-medium text-lg italic hover:text-emerald-600">For CEO/Founders</a>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsFormOpen(true);
              }}
              className="bg-emerald-600 text-white px-5 py-4 mt-4 rounded-xl hover:bg-emerald-700 transition-all text-center font-bold text-lg w-full"
            >
              Làm bài test miễn phí
            </button>
          </div>
        )}
      </nav>

      {/* 1. Hero Section */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7">
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-700 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
              Học đúng ngay từ đầu
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-4 md:mb-6 text-slate-900">
              Học tiếng Anh đúng mục tiêu. <br className="hidden lg:block" />
              <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-4 md:underline-offset-8 text-shadow-sm">Đúng cấp độ.</span> Đúng lộ trình.
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-slate-600 mb-8 md:mb-10 leading-relaxed max-w-2xl">
              Không học lan man. Không chọn sai khóa. Bắt đầu bằng bài test và bản phân tích lộ trình để biết bạn đang ở đâu, cần cải thiện gì, và nên đi theo chương trình nào để tiến nhanh hơn.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
              <button 
                onClick={() => setIsFormOpen(true)}
                className="w-full sm:w-auto bg-emerald-600 text-white px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-100 group"
              >
                Làm bài test miễn phí
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto text-center justify-center flex bg-white border-2 border-slate-200 text-slate-700 px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-slate-50 transition-all">
                Nhận tư vấn lộ trình
              </button>
            </div>
            
            <div className="flex flex-col gap-3">
               <button className="text-slate-500 text-sm hover:text-emerald-600 flex items-center gap-2 group transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"></div>
                Tôi là CEO / Founder / Quản lý
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-slate-400 italic">
                Phù hợp cho người mới bắt đầu, người cần tăng tốc IELTS, người học 1-1, nhóm quản lý cấp cao và doanh nghiệp cần đào tạo nội bộ.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-5 bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm relative overflow-hidden mt-8 md:mt-0">
            <div className="relative z-10">
              <h3 className="font-bold text-lg md:text-xl mb-4 md:mb-6">Bạn đang ở đâu?</h3>
              <div className="space-y-3">
                {[
                  "Tôi đang mất gốc / cần nền tảng",
                  "Tôi muốn tăng tốc IELTS / giao tiếp",
                  "Tôi cần học 1-1",
                  "Tôi là CEO / Founder / Owner",
                  "Tôi cần giải pháp cho doanh nghiệp"
                ].map((item, idx) => (
                  <button key={idx} className="w-full text-left p-3 md:p-4 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 rounded-xl transition-all flex items-center justify-between group">
                    <span className="font-medium text-sm md:text-base group-hover:text-emerald-700">{item}</span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
            {/* Aesthetic element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="bg-slate-50 py-10 md:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="lg:max-w-xs text-center lg:text-left">
              <p className="font-bold text-slate-900 leading-snug">
                Một lộ trình tốt không bắt đầu bằng việc bán khóa học. Nó bắt đầu bằng việc nhìn đúng vấn đề.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 flex-1 w-full">
              {[
                { title: "Đánh giá đầu vào", desc: "Xác thực trước khi xếp lớp" },
                { title: "Phân loại mục tiêu", desc: "Dựa trên nhu cầu thực tế" },
                { title: "Theo sát lộ trình", desc: "Không để học viên bỏ cuộc" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-start border-l-2 border-emerald-500/20 pl-4 lg:pl-6">
                  <span className="font-bold text-slate-900 text-sm md:text-base">{item.title}</span>
                  <span className="text-xs md:text-sm text-slate-500 italic">{item.desc}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 lg:gap-8 border-t border-slate-200 pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8 justify-center w-full lg:w-auto">
              <div className="text-center">
                <div className="text-xl font-bold">15+</div>
                <div className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Năm kinh nghiệm</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">5,000+</div>
                <div className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Học viên</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">120+</div>
                <div className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">Doanh nghiệp</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pain Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="relative mb-8 md:mb-0 max-w-sm mx-auto md:max-w-full">
              <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80" 
                  alt="Người học nỗ lực nhưng thiếu phương hướng" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-all duration-500"></div>
              </div>
              <div className="absolute -bottom-4 right-2 md:-bottom-6 md:-right-6 bg-white p-4 md:p-6 rounded-2xl shadow-xl w-[220px] md:w-[240px] border border-slate-100 z-10">
                <Quote className="text-emerald-500 mb-2 w-4 h-4 md:w-5 md:h-5" />
                <p className="text-xs md:text-sm font-medium italic text-slate-600 leading-relaxed">
                  "Hầu hết chúng ta đều nỗ lực, chỉ là đang nỗ lực trong bóng tối."
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 leading-tight">
                Phần lớn người học không thiếu cố gắng. <br />
                <span className="text-emerald-600">Họ đang đi sai lộ trình.</span>
              </h2>
              <div className="space-y-5 md:space-y-6 text-slate-600 leading-relaxed text-sm md:text-base">
                <p>
                  Nhiều người học tiếng Anh rất lâu nhưng vẫn không dùng được khi cần. Không phải vì họ học kém. Mà vì họ thường gặp một trong những vấn đề này:
                </p>
                <ul className="space-y-3 md:space-y-4">
                  {[
                    "Học sai cấp độ nên càng học càng mơ hồ",
                    "Học sai mục tiêu nên học nhiều mà không dùng được",
                    "Không có ai chỉ ra đúng điểm yếu thật sự",
                    "Không được theo sát đủ đều để duy trì động lực",
                    "Chọn khóa học theo cảm tính thay vì theo dữ liệu đầu vào"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                        <X size={12} className="text-red-400" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-4 border-t border-slate-100 font-medium">
                  Với người đi làm, founder, quản lý và doanh nghiệp, vấn đề còn rõ hơn. Họ không cần thêm một khóa học chung chung. Họ cần một lộ trình giúp họ dùng tiếng Anh đúng trong bối cảnh công việc.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cách tiếp cận khác biệt */}
      <section id="lo-trinh" className="py-16 md:py-24 px-4 md:px-10 bg-emerald-950 text-white rounded-none sm:rounded-[3rem] mx-0 sm:mx-4 mb-16 md:mb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">Tiếng Anh không được bán như một khóa học chung.</h2>
            <p className="text-emerald-100/70 text-base md:text-lg">
              Chúng tôi thiết kế nó như một lộ trình đúng mục tiêu. Không bắt đầu bằng câu hỏi “bạn mua khóa nào”, chúng tôi bắt đầu bằng 3 trụ cột:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                step: "Bước 1",
                title: "Đánh giá đầu vào",
                desc: "Xác định năng lực hiện tại, thói quen học, điểm nghẽn và mục tiêu thực tế của riêng bạn.",
                icon: <BarChart3 className="w-8 h-8" />
              },
              {
                step: "Bước 2",
                title: "Phân loại lộ trình",
                desc: "Không phải ai cũng nên vào lớp giống nhau. Mỗi người cần một hành trình phù hợp với nền tảng và nhịp học.",
                icon: <Target className="w-8 h-8" />
              },
              {
                step: "Bước 3",
                title: "Theo sát đủ đều",
                desc: "Học tốt nằm ở nhịp theo dõi, phản hồi, nhắc nhở và giữ động lực đi đến kết quả thật.",
                icon: <UserCheck className="w-8 h-8" />
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="text-emerald-400 font-bold text-xs md:text-sm tracking-widest uppercase mb-2 block">{item.step}</span>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{item.title}</h3>
                <p className="text-emerald-100/60 leading-relaxed text-sm md:text-base">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 md:mt-20 text-center">
            <p className="text-lg md:text-2xl italic text-emerald-100/80 font-light max-w-2xl mx-auto leading-relaxed">
              Mục tiêu không phải cho bạn “học nhiều hơn”.<br className="hidden md:block"/>
              <strong className="text-white font-bold not-italic md:ml-2">Mục tiêu là cho bạn “đi đúng hơn”.</strong>
            </p>
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 md:w-80 md:h-80 bg-emerald-600/20 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>
      </section>

      {/* 5. Phân luồng theo nhu cầu */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Chọn đúng hành trình của bạn</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">Bạn không cần đọc hết mọi khóa học. Chỉ cần đi vào đúng nhánh phù hợp với mục tiêu hiện tại.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {[
              { title: "Nền tảng / Mất gốc", desc: "Dành cho người chưa chắc ngữ pháp, thiếu phản xạ hoặc học mãi chưa lên.", cta: "Xem lộ trình Foundation" },
              { title: "Tăng tốc / IELTS", desc: "Dành cho người cần đạt IELTS Foundation, 5.5+ hoặc giao tiếp chuyên nghiệp nhanh chóng.", cta: "Xem chương trình tăng tốc" },
              { title: "Cá nhân hóa 1-1", desc: "Dành cho người bận rộn, cần lộ trình riêng biệt và mức độ kèm sát cao nhất.", cta: "Đăng ký tư vấn 1-1" },
              { title: "CEO / Founder", desc: "Tiếng Anh như một công cụ lãnh đạo, định vị bản thân và phát triển doanh nghiệp.", cta: "Đặt lịch trao đổi riêng", highlight: true },
              { title: "Doanh nghiệp", desc: "Giải pháp đào tạo nội bộ bài bản với hệ thống theo dõi và báo cáo rõ ràng.", cta: "Nhận tư vấn B2B" }
            ].map((item, idx) => (
              <div key={idx} className={`p-6 md:p-8 rounded-3xl border transition-all hover:shadow-xl ${item.highlight ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-100'}`}>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">{item.title}</h3>
                <p className={`text-sm mb-6 md:mb-8 leading-relaxed ${item.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
                <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${item.highlight ? 'bg-emerald-600 text-white hover:bg-emerald-500' : 'bg-slate-100 text-slate-700 hover:bg-emerald-600 hover:text-white'}`}>
                  {item.cta}
                  <ChevronRight size={14} />
                </button>
              </div>
            ))}
            <div className="p-6 md:p-8 rounded-3xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-center bg-white/50 min-h-[200px]">
              <Plus className="text-slate-400 mb-3 md:mb-4 w-6 h-6 md:w-8 md:h-8" />
              <p className="text-slate-400 text-xs md:text-sm italic">Sắp có thêm nhiều<br />lộ trình chuyên sâu</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lead Magnet Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto bg-emerald-600 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 md:p-20 text-center text-white relative shadow-2xl shadow-emerald-200">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">Bắt đầu bằng bài test và bản phân tích lộ trình.</h2>
          <p className="text-emerald-100 text-base md:text-lg mb-8 md:mb-10 opacity-90 max-w-2xl mx-auto">
            Chỉ trong vài phút, bạn sẽ có góc nhìn rõ hơn về trình độ hiện tại và hướng đi phù hợp nhất với mục tiêu của mình.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-12 text-left w-max mx-auto md:w-full md:mx-0">
            {[
              "Đánh giá năng lực",
              "Gợi ý nhóm lộ trình",
              "Nhận diện điểm nghẽn",
              "Đề xuất bước tiếp theo"
            ].map((point, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-emerald-300 flex-shrink-0 md:w-4 md:h-4" />
                <span className="text-sm font-medium">{point}</span>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => setIsFormOpen(true)}
            className="w-full sm:w-auto bg-white text-emerald-900 px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl hover:scale-105 active:scale-95 transition-all shadow-lg inline-flex items-center justify-center gap-2 sm:gap-3"
          >
            LÀM BÀI TEST MIỄN PHÍ
          </button>
          
          <p className="mt-6 text-xs text-emerald-200/70 italic">
            Không mất phí. Không cần quyết định học ngay. Mục tiêu là giúp bạn nhìn đúng điểm xuất phát của mình.
          </p>
          
          {/* Abstract decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-white/10 rounded-full -mr-16 -mt-16 md:-mr-20 md:-mt-20 blur-xl md:blur-2xl pointer-events-none"></div>
        </div>
      </section>

      {/* 7. Core Offers */}
      <section id="chuong-trinh" className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-4 md:gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">Mọi nỗ lực đều cần điểm đến</h2>
              <p className="text-slate-500 max-w-xl text-sm md:text-base">Từ nền tảng đến tăng tốc, mỗi nhóm sẽ có một lộ trình khác nhau. Bạn không cần học gói đắt nhất, bạn cần học đúng gói phù hợp nhất.</p>
            </div>
            <div className="hidden md:block">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Core Packages</span>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              { title: "Lớp nhóm nhỏ", detail: "6–8 học viên, có tương tác và nhịp học đều để giữ động lực.", cta: "Xem lớp nhóm nhỏ" },
              { title: "IELTS 5.5 Roadmap", detail: "Đi từ nền đến mục tiêu rõ ràng, tránh học dàn trải thiếu định hướng.", cta: "Lộ trình IELTS" },
              { title: "1-1 Tutoring", detail: "Lộ trình riêng, tốc độ riêng, kèm sát 100% để bứt phá giới hạn.", cta: "Tư vấn 1-1" },
              { title: "Membership", detail: "Học theo chuyên đề hoặc duy trì thói quen với chi phí linh hoạt.", cta: "Xem chương trình" }
            ].map((offer, idx) => (
              <div key={idx} className="group p-6 md:p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-emerald-200 transition-all hover:shadow-2xl hover:shadow-emerald-100 flex flex-col h-full">
                <div className="mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 group-hover:text-emerald-700">{offer.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{offer.detail}</p>
                </div>
                <button className="mt-auto flex items-center gap-2 text-emerald-600 font-bold text-xs md:text-sm group-hover:gap-3 md:group-hover:gap-4 transition-all uppercase tracking-tight">
                  {offer.cta}
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Case Studies */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-10 md:gap-12">
            <div className="lg:col-span-1">
              <span className="text-emerald-500 font-bold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4 block underline decoration-emerald-500/30 underline-offset-4">Success Stories</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight">Người học không chỉ cần cảm giác tiến bộ. Họ cần kết quả thật.</h2>
              <p className="text-slate-400 leading-relaxed mb-8 md:mb-10 text-sm md:text-base">
                Một lộ trình tốt phải tạo ra thay đổi có thể nhìn thấy, đo được hoặc cảm nhận rõ trong thực tế học tập và công việc.
              </p>
              <div className="space-y-6 hidden lg:block">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 italic text-slate-300">
                  "Tiếng Anh của tôi thay đổi hoàn toàn từ lúc chuyển sang học 1-1 theo đúng điểm nghẽn giao tiếp thay vì cứ mải mê luyện đề."
                  <div className="mt-4 not-italic font-bold text-white text-sm">— Học viên Founder / 34 tuổi</div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5 md:gap-6">
              {[
                { 
                  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
                  title: "Mất gốc đến nền tảng vững", 
                  tags: ["Beginner", "3 Months"], 
                  desc: "Học viên A từ việc không dám mở lời đến việc tự tin giao tiếp các chủ đề công sở cơ bản sau 12 tuần học lộ trình Foundation." 
                },
                { 
                  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
                  title: "Tăng 2.0 IELTS trong 2 tháng", 
                  tags: ["IELTS", "Intensive"], 
                  desc: "Tập trung sửa đúng điểm nghẽn Writing và Speaking giúp học viên B bứt phá từ 5.0 lên 7.0 kịp thời gian nộp hồ sơ." 
                },
                { 
                  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
                  title: "Cải thiện vị thế lãnh đạo", 
                  tags: ["Manager", "Customized"], 
                  desc: "Quản lý cấp cao tại một tập đoàn đa quốc gia cần nâng cấp vốn từ chuyên sâu và tư duy trình bày để làm việc với Global team." 
                },
                { 
                  avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
                  title: "Đào tạo nội bộ 50+ nhân sự", 
                  tags: ["B2B", "Scale"], 
                  desc: "Dự án chuyển đổi ngôn ngữ cho đội ngũ Sales, giúp tăng tỷ lệ chốt đơn với khách hàng nước ngoài lên 30%." 
                }
              ].map((item, idx) => (
                <div key={idx} className="p-6 md:p-8 rounded-3xl bg-white/10 border border-white/5 hover:border-emerald-500/50 transition-all group">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={item.avatar} alt={item.title} className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500/20" />
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 group-hover:text-emerald-400">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Premium Section - High Ticket (Cinematic Style) */}
      <section id="premium" className="relative py-20 md:py-32 px-4 sm:px-6 bg-black overflow-hidden group">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80" 
            alt="Mentorship cho CEO" 
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/20 to-transparent pointer-events-none"></div>
        {/* Subtle decorative grid */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="w-10 h-1 md:w-12 bg-emerald-500 mb-6 md:mb-8"></div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
                Mentorship dành cho <br className="hidden md:block" />
                <span className="italic font-serif text-emerald-500">CEO, Founder, Owner.</span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg lg:text-xl leading-relaxed mb-10 md:mb-12 max-w-xl font-light">
                Đây không phải chương trình dành cho số đông. Đây là nhánh dành cho người cần mức độ cá nhân hóa cao, mục tiêu rõ và một cách tiếp cận phù hợp với nhịp làm việc, trách nhiệm của người dẫn dắt.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-4 lg:gap-y-6 mb-10 md:mb-12">
                {[
                  "Giao tiếp mạch lạc, chuyên sâu",
                  "Tư duy & trình bày vị thế lãnh đạo",
                  "Cá nhân hóa 100% theo bối cảnh",
                  "Nhịp học linh hoạt tối đa"
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Star size={16} className="text-emerald-500 fill-emerald-500 flex-shrink-0" />
                    <span className="text-slate-300 font-medium text-sm md:text-base">{point}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-start sm:items-center">
                <button className="w-full sm:w-auto text-center justify-center bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-none font-bold text-base md:text-lg hover:bg-emerald-500 hover:text-white transition-all">
                  ĐĂNG KÝ TRAO ĐỔI RIÊNG
                </button>
                <div className="flex items-center text-slate-500 text-sm italic w-full justify-center sm:w-auto">
                  Chỉ nhận 5 suất Mentorship mỗi quý
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="relative p-1 bg-gradient-to-br from-emerald-500/50 to-transparent rounded-2xl">
                <div className="bg-zinc-900 rounded-xl p-6 md:p-10 shadow-2xl">
                  <h3 className="text-emerald-500 font-bold mb-6 text-lg md:text-xl tracking-wide uppercase">Chương trình tập trung vào</h3>
                  <div className="space-y-5 md:space-y-6">
                    {[
                      { q: "Problem", a: "Có kiến thức nhưng chưa diễn đạt đủ mạch lạc để thuyết phục đối tác." },
                      { q: "Focus", a: "Giao tiếp trong họp hành, trình bày chiến lược và làm việc với đối tác Global." },
                      { q: "Value", a: "Nâng tầm tư duy và định vị bản thân trong môi trường chuyên nghiệp quốc tế." }
                    ].map((item, idx) => (
                      <div key={idx} className="border-b border-white/5 pb-5 md:pb-6 last:border-0 last:pb-0">
                        <span className="text-slate-500 text-[10px] md:text-xs font-black uppercase mb-1.5 md:mb-2 block tracking-widest">{item.q}</span>
                        <p className="text-slate-200 font-medium leading-relaxed text-sm md:text-base">{item.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Doanh nghiệp / Bizlingo */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-slate-600 text-[10px] md:text-xs font-bold uppercase mb-4 md:mb-6 tracking-widest">Enterprise Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-slate-900 leading-tight">Tiếng Anh cho đội ngũ và quản lý doanh nghiệp.</h2>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Đào tạo nội bộ hiệu quả không nên dừng ở việc mở một lớp học chung. Doanh nghiệp cần hệ thống đo lường được hiệu quả đào tạo.
            </p>
            
            <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
              {[
                "Đánh giá đầu vào & phân nhóm chuẩn xác",
                "Lộ trình thiết kế riêng cho từng phòng ban",
                "Hệ thống theo dõi tiến độ thời gian thực",
                "Báo cáo định kỳ về sự tiến bộ của đội ngũ"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-700">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0">
                    <CheckCircle2 size={12} />
                  </div>
                  <span className="font-medium text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>
            
            <button className="w-full sm:w-auto justify-center border-2 border-slate-900 text-slate-900 px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center gap-2 group">
              Nhận đề xuất cho doanh nghiệp
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3 md:gap-4 order-1 md:order-2">
            <div className="aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80" 
                alt="Đào tạo nội bộ doanh nghiệp" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
            </div>
            <div className="aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden mt-8 md:mt-12 shadow-lg border border-slate-100 group">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" 
                alt="Báo cáo tiến độ học tập" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Vì sao nên bắt đầu từ chẩn đoán */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Tiết kiệm hàng trăm giờ học sai.</h2>
          <p className="text-slate-600 leading-relaxed mb-8 md:mb-10 text-base md:text-lg">
            Rất nhiều người mất thêm vài tháng, thậm chí vài năm, chỉ vì bắt đầu sai lớp, sai cấp độ hoặc sai mục tiêu. Một bài test đầu vào và một bản phân tích đúng có thể giúp bạn tránh phần lớn sự vòng vo đó.
          </p>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="w-full sm:w-auto bg-emerald-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-lg md:text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200"
          >
            Làm bài test ngay
          </button>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 md:mb-12 text-center underline decoration-emerald-200 underline-offset-8">Câu hỏi thường gặp</h2>
          <div className="space-y-3 md:space-y-4">
            {[
              { q: "Tôi không biết mình đang ở trình độ nào thì bắt đầu thế nào?", a: "Bạn có thể bắt đầu bằng bài test đầu vào. Sau đó hệ thống sẽ giúp phân tích sơ bộ và gợi ý hướng đi phù hợp hơn thay vì chọn lớp theo cảm tính." },
              { q: "Tôi bận và không có nhiều thời gian thì có học được không?", a: "Có. Quan trọng là chọn đúng lộ trình và đúng nhịp học. Với người bận, việc cá nhân hóa hoặc phân nhóm đúng ngay từ đầu thường quan trọng hơn việc học thật nhiều." },
              { q: "Học online có được theo sát không?", a: "Có thể, nếu hệ thống theo dõi, phản hồi và nhắc nhở được thiết kế tốt. Online không phải vấn đề. Vấn đề là người học có được dẫn đi đúng cách hay không." },
              { q: "Tôi là founder / quản lý, tôi không muốn học theo kiểu đại trà thì sao?", a: "Bạn có thể đi theo nhánh tư vấn riêng dành cho CEO, Founder, Owner. Nhánh này được thiết kế để tập trung vào mục tiêu công việc, giao tiếp, tư duy và định vị cá nhân bằng tiếng Anh." },
              { q: "Doanh nghiệp muốn bắt đầu thì cần làm gì trước?", a: "Bước đầu tiên là trao đổi để xác định mục tiêu đào tạo, nhóm nhân sự liên quan và mức độ theo dõi cần có. Sau đó mới chọn phương án phù hợp." }
            ].map((faq, idx) => (
              <div key={idx} className="border border-slate-100 rounded-2xl overflow-hidden hover:border-emerald-200 transition-all">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-slate-50 transition-all"
                >
                  <span className="font-bold text-slate-800 text-sm md:text-base pr-4">{faq.q}</span>
                  {activeFaq === idx ? <Minus size={18} className="text-emerald-500 flex-shrink-0" /> : <Plus size={18} className="text-slate-400 flex-shrink-0" />}
                </button>
                {activeFaq === idx && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6 text-slate-600 leading-relaxed text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Final CTA */}
      <section className="py-20 md:py-32 px-4 sm:px-6 relative bg-slate-900 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-white to-emerald-500"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-6 md:mb-8 leading-tight">
            Đừng học thêm một chương trình nữa nếu bạn vẫn chưa biết mình nên đi lộ trình nào.
          </h2>
          <p className="text-slate-400 text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto">
            Bắt đầu bằng việc nhìn đúng điểm hiện tại của mình. Khi đã rõ vấn đề và rõ hướng đi, việc học sẽ nhanh hơn, nhẹ hơn và hiệu quả hơn.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setIsFormOpen(true)}
                className="w-full sm:w-auto bg-emerald-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-base md:text-xl hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/40"
              >
                Làm bài test miễn phí
              </button>
              <button className="w-full sm:w-auto bg-white/10 text-white px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-base md:text-xl hover:bg-white/20 transition-all backdrop-blur-md">
                Nhận tư vấn lộ trình
              </button>
            </div>
            <button className="text-emerald-400 text-sm md:text-base hover:text-white transition-colors font-medium border-b border-emerald-400/30 pb-1 mt-2 md:mt-0">
              Tư vấn riêng cho CEO / Founder / Doanh nghiệp
            </button>
          </div>
        </div>
        {/* Artistic blur */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 md:w-80 md:h-80 bg-emerald-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="font-bold tracking-tight">ENGLISH 365</span>
          </div>
          <div className="text-slate-400 text-xs md:text-sm">
            © 2026 English 365. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-slate-400 text-xs md:text-sm">
            <a href="#" className="hover:text-slate-900">Điều khoản</a>
            <a href="#" className="hover:text-slate-900">Bảo mật</a>
            <a href="#" className="hover:text-slate-900">Liên hệ</a>
          </div>
        </div>
      </footer>

      {/* Registration Modal Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsFormOpen(false)}
          ></div>
          <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] w-full max-w-xl relative z-10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            {isSubmitted ? (
              <div className="p-8 md:p-16 text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8">
                  <CheckCircle2 size={32} className="md:w-10 md:h-10" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Cảm ơn bạn!</h2>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                  Thông tin của bạn đã được ghi nhận. Hệ thống đang xử lý bài test gửi đến email/số điện thoại của bạn.
                </p>
                <div className="space-y-3">
                  <button className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-bold text-sm md:text-base">Xem tài liệu bắt đầu</button>
                  <button className="w-full py-3.5 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm md:text-base">Đặt lịch tư vấn nhanh</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 sm:p-8 md:p-12 w-full">
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold mb-1 md:mb-2 leading-tight">Nhận bài test & <br />phân tích lộ trình</h2>
                      <p className="text-slate-500 text-xs md:text-sm">Điền thông tin để hệ thống gợi ý hướng đi phù phù hợp.</p>
                    </div>
                    <button 
                      onClick={() => setIsFormOpen(false)}
                      className="text-slate-400 hover:text-slate-900 transition-colors p-2 bg-slate-50 rounded-full"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 md:mb-2 block">Họ và tên</label>
                        <input required type="text" placeholder="Trudie..." className="w-full p-3 md:p-3.5 text-sm md:text-base bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                      </div>
                      <div>
                        <label className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 md:mb-2 block">Số điện thoại</label>
                        <input required type="tel" placeholder="090..." className="w-full p-3 md:p-3.5 text-sm md:text-base bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 md:mb-2 block">Email</label>
                      <input required type="email" placeholder="hello@domain.com" className="w-full p-3 md:p-3.5 text-sm md:text-base bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 md:mb-2 block">Mục tiêu của bạn</label>
                      <select className="w-full p-3 md:p-3.5 text-sm md:text-base bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none">
                        <option>Xây lại nền tảng</option>
                        <option>Tăng tốc IELTS</option>
                        <option>Giao tiếp công việc</option>
                        <option>CEO / Founder Mentorship</option>
                        <option>Đào tạo doanh nghiệp</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 md:mb-2 block">Trình độ tự đánh giá</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Mất gốc', 'Cơ bản', 'Khá', 'Tốt'].map((lvl) => (
                          <button key={lvl} type="button" className="py-2 text-xs md:text-sm border border-slate-100 rounded-lg hover:bg-emerald-50 hover:border-emerald-200 text-slate-600 transition-all">{lvl}</button>
                        ))}
                      </div>
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full bg-emerald-600 text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 mt-2 md:mt-4"
                    >
                      Gửi và nhận bài test ngay
                    </button>
                    <p className="text-[10px] text-center text-slate-400">Thông tin được bảo mật và chỉ dùng để phân tích lộ trình của bạn.</p>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;