'use client';
import React, { useState } from 'react';

const CandidateCardPage = () => {
  // Dữ liệu giả (Hardcode) cho Ngày 8-9 - Nga có thể sửa tên ở đây
  const [candidates, setCandidates] = useState([
    { 
      id: 1, 
      name: "Ứng viên A", // Sửa tên tại đây
      votes: 1200, 
      percentage: 45, 
      rank: "Top 1",
      avatar: "/top1.webp" // Ảnh đại diện giả
    },
    { 
      id: 2, 
      name: "Ứng viên B", // Sửa tên tại đây
      votes: 805, 
      percentage: 30, 
      rank: "Top 2",
      avatar: "/top2.jpg" 
    },
  ]);

  return (
    <div className="bg-[#f7f9fb] text-[#191c1e] min-h-screen font-['Manrope']">
      {/* Import Fonts & Icons */}
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />

      {/* Header Bar */}
      <header className="fixed top-0 w-full flex justify-between items-center px-8 h-20 bg-white/30 backdrop-blur-xl z-50 border-b border-white/20 shadow-xl shadow-slate-500/10">
        <span className="text-2xl font-black bg-gradient-to-r from-slate-600 to-slate-400 bg-clip-text text-transparent font-['Plus_Jakarta_Sans']">OasisVote</span>
        <div className="flex items-center gap-2 bg-slate-900/80 text-white px-4 py-2 rounded-full backdrop-blur-lg">
          <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
          <span className="text-sm font-medium font-['Plus_Jakarta_Sans']">0x...Nga</span>
        </div>
      </header>

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Banner Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-tr from-[#111c2d] to-[#3c475a] p-12 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#005f54]/30 border border-[#3cddc7]/20 text-[#3cddc7] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-[#3cddc7] animate-pulse"></span>
                Đang diễn ra
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white font-['Plus_Jakarta_Sans'] tracking-tight">
                Bầu chọn Đại sứ Thương hiệu 2026
              </h1>
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#62fae3]/10 blur-[120px] rounded-full"></div>
          </div>
        </section>

        {/* Candidate List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-[#323d50] mb-8">Danh sách ứng viên</h2>
            
            <div className="space-y-6">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="bg-white/50 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg hover:-translate-y-1 transition-all flex items-center gap-6 group">
                  
                  {/* Avatar Frame */}
                  <div className="relative w-16 h-16 shrink-0">
                    <img 
                      src={candidate.avatar} 
                      alt={candidate.name} 
                      className="w-full h-full rounded-full object-cover border-2 border-[#3cddc7]/50 p-1 bg-white"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#323d50] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {candidate.rank}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-end mb-2">
                      <h3 className="text-xl font-bold text-[#323d50] font-['Plus_Jakarta_Sans']">{candidate.name}</h3>
                      <div className="text-right">
                        <span className="text-lg font-bold text-[#00453d]">{candidate.percentage}%</span>
                        <span className="text-xs text-slate-500 ml-2">{candidate.votes} phiếu</span>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#3cddc7] rounded-full shadow-[0_0_10px_rgba(60,221,199,0.5)] transition-all duration-1000" 
                        style={{ width: `${candidate.percentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Vote Button */}
                  <button className="bg-[#323d50] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#3cddc7] hover:text-[#111c2d] transition-all active:scale-95 shadow-lg">
                    Bỏ phiếu
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-white/40 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-sm">
              <h2 className="text-xl font-bold font-['Plus_Jakarta_Sans'] text-[#323d50] mb-6">Thông tin chung</h2>
              <div className="space-y-4 text-sm text-slate-600">
                <p>Tổng số người tham gia: <strong className="text-[#323d50]">15,402</strong></p>
                <p>Thời gian còn lại: <strong className="text-[#323d50]">2 ngày 4 giờ</strong></p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default CandidateCardPage;