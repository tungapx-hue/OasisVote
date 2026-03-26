"use client";

import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-200 selection:bg-teal-500/30 overflow-x-hidden">
      <style jsx global>{`
        body {
          font-family: 'Manrope', sans-serif;
          background: radial-gradient(circle at 10% 10%, #1e293b 0%, #0f172a 30%, #1e293b 70%, #334155 100%);
          background-attachment: fixed;
        }
        .headline-font {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
      `}</style>

      <main className="flex-grow flex items-center justify-center px-6 pt-24 pb-12">
        <div className="relative w-full max-w-5xl">
          <div className="absolute -top-32 -left-32 w-[20rem] h-[20rem] bg-teal-500/10 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute -bottom-32 -right-32 w-[20rem] h-[20rem] bg-indigo-600/20 rounded-full blur-[100px]"></div>

          <div className="relative bg-white/[0.03] backdrop-blur-[40px] border border-white/10 rounded-3xl shadow-2xl p-8 md:p-20 flex flex-col items-center text-center">
            <div className="mb-10 w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-lg border border-white/20 relative group">
              <span className="material-symbols-outlined text-teal-400 text-5xl transition-transform group-hover:scale-110 duration-500">computer</span>
              <div className="absolute -bottom-1 -right-1 bg-teal-400 rounded-full p-1 border-2 border-slate-900">
                <span className="material-symbols-outlined text-slate-900 text-[10px] font-bold">check</span>
              </div>
            </div>

            <h1 className="headline-font font-extrabold text-5xl md:text-7xl mb-6 tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent">
              OasisVote
            </h1>

            <div className="max-w-2xl space-y-4 mb-12 text-center">
              <p className="text-xl md:text-2xl font-semibold text-teal-400 headline-font">
                Nền tảng bỏ phiếu ẩn danh phi tập trung
              </p>
              <p className="text-sm md:text-base text-slate-400 font-medium leading-relaxed">
                Được bảo vệ bởi Oasis Sapphire - Quyền riêng tư tuyệt đối cho mọi lựa chọn của bạn. 
                Dữ liệu được mã hóa hoàn toàn, đảm bảo tính minh bạch mà không ảnh hưởng tới danh tính.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
              <button className="group relative w-full sm:w-auto px-10 py-4 bg-teal-500 rounded-full text-slate-900 font-bold text-lg hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all active:scale-95">
                Kết nối ví ngay
              </button>
              <button className="w-full sm:w-auto px-8 py-4 text-white font-semibold border border-white/10 rounded-full bg-white/5 hover:bg-white/10 transition-all">
                Xem hướng dẫn
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full py-12 flex flex-col items-center gap-6 border-t border-white/5">
        <p className="headline-font text-[10px] uppercase tracking-widest font-light text-slate-500">
          © 2026 OasisVote. Dự án dAppNhaLam bởi Nguyễn Tú Nga & Duy & Hà.
        </p>
      </footer>
    </div>
  );
}