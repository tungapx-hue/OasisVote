'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const CreateElectionPage = () => {
  // Quản lý danh sách phương án để Nga có thể sửa tên trực tiếp
  const [options, setOptions] = useState([
    { id: 1, name: "Phương án A", avatar: "/top1.webp" },
    { id: 2, name: "Phương án B", avatar: "/top2.jpg" }
  ]);

  // Hàm xử lý khi Nga gõ thay đổi tên phương án
  const handleNameChange = (id: number, newName: string) => {
    setOptions(options.map(opt => opt.id === id ? { ...opt, name: newName } : opt));
  };

  const addOption = () => {
    const newId = options.length > 0 ? Math.max(...options.map(o => o.id)) + 1 : 1;
    setOptions([...options, { id: newId, name: `Phương án mới`, avatar: "/top5.png" }]);
  };

  const removeOption = (id: number) => {
    setOptions(options.filter(opt => opt.id !== id));
  };

  return (
    <div className="text-white selection:bg-[#3cddc7]/30 min-h-screen font-['Manrope'] bg-[#0d1c2e]">
      {/* Import Fonts & Icons */}
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700" rel="stylesheet" />
      
      <style>{`
        body { background: radial-gradient(circle at top right, #111c2d, #0d1c2e); }
      `}</style>

      {/* TopAppBar - Đã đổi thành OasisVote */}
      <header className="fixed top-0 w-full flex justify-between items-center px-8 py-4 bg-white/5 backdrop-blur-xl z-50 border-b border-white/5">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans'] uppercase">OasisVote</span>
        </div>
        <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur-lg px-4 py-2 rounded-full border border-white/10 shadow-lg">
          <span className="material-symbols-outlined text-[#3cddc7] text-sm">account_balance_wallet</span>
          <span className="text-xs font-mono text-white/80">0x...Nga</span>
        </div>
      </header>

      <main className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight text-white mb-4">
            Tạo Bầu cử mới
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Thiết lập một cuộc bầu cử minh bạch và bảo mật trên Oasis Protocol.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <form className="relative z-10 space-y-16">
            
            {/* Section 1: Thông tin chung */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#3cddc7] border border-white/10">
                  <span className="material-symbols-outlined">description</span>
                </div>
                <h2 className="text-2xl font-semibold font-['Plus_Jakarta_Sans'] text-white">Thông tin chung</h2>
              </div>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Tên cuộc bầu cử</label>
                  <input type="text" placeholder="Ví dụ: Bầu cử Đại sứ 2026" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-[#3cddc7]/50 outline-none transition-all placeholder:text-slate-600" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Mô tả mục tiêu</label>
                  <textarea rows={4} placeholder="Nhập chi tiết..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-[#3cddc7]/50 outline-none transition-all placeholder:text-slate-600 resize-none"></textarea>
                </div>
              </div>
            </section>

            {/* Section 2: Lựa chọn biểu quyết - Đã thêm tính năng Sửa Tên */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#3cddc7] border border-white/10">
                    <span className="material-symbols-outlined">list_alt</span>
                  </div>
                  <h2 className="text-2xl font-semibold font-['Plus_Jakarta_Sans'] text-white">Lựa chọn biểu quyết</h2>
                </div>
                <button type="button" onClick={addOption} className="text-sm font-semibold text-[#3cddc7] hover:text-white flex items-center gap-2 transition-colors">
                  <span className="material-symbols-outlined text-lg">add_circle</span>
                  Thêm phương án
                </button>
              </div>

              <div className="space-y-4">
                {options.map((opt, index) => (
                  <div key={opt.id} className="flex items-center gap-4 group">
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-4 focus-within:border-[#3cddc7]/50 transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0">
                        <img src={opt.avatar} alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-slate-500 font-mono text-sm">0{index + 1}</span>
                      {/* INPUT để Nga có thể sửa tên phương án trực tiếp */}
                      <input 
                        type="text" 
                        value={opt.name}
                        onChange={(e) => handleNameChange(opt.id, e.target.value)}
                        className="bg-transparent border-none p-0 w-full text-white focus:ring-0 font-medium placeholder:text-slate-500"
                        placeholder="Nhập tên ứng viên..."
                      />
                    </div>
                    <button type="button" onClick={() => removeOption(opt.id)} className="w-12 h-12 rounded-xl flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Footer Actions */}
            <div className="pt-12 flex flex-col md:flex-row items-center justify-end gap-6 border-t border-white/10">
              <Link href="/elections" className="text-slate-400 font-semibold hover:text-white transition-all">Hủy bỏ</Link>
              <button type="button" className="w-full md:w-auto bg-[#3cddc7] text-[#00453d] font-bold px-12 py-4 rounded-full flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(60,221,199,0.3)] hover:scale-105 transition-all duration-300">
                Xác nhận tạo
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreateElectionPage;