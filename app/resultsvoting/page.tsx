'use client';
import React, { useState } from 'react';

const OasisVoteFinalPage = () => {
  // Trạng thái: 'none' | 'waiting' | 'success' | 'error'
  const [status, setStatus] = useState<'none' | 'waiting' | 'success' | 'error'>('none');

  // Bước 1: Kích hoạt quy trình khi nhấn nút chính
  const handleConfirm = () => {
    setStatus('waiting');
    // Giả lập chờ ví xác nhận trong 2.5 giây
    setTimeout(() => {
      setStatus('success');
    }, 2500);
  };

  // Bước 2: Chuyển sang lỗi mạng khi người dùng tưởng đã xong
  const triggerError = () => {
    setStatus('error');
  };

  return (
    <div className="bg-[#0d1c2e] min-h-screen text-white font-['Manrope'] selection:bg-teal-500/30 relative overflow-hidden">
      {/* Import Styles */}
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Manrope:wght@400;600&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700" rel="stylesheet" />

      {/* Background Mesh (Vortex Style) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className={`absolute w-[800px] h-[800px] rounded-full blur-[120px] -top-1/4 -left-1/4 transition-colors duration-1000 ${status === 'error' ? 'bg-red-900/20' : 'bg-[#00453d]/20'}`}></div>
      </div>

      {/* Giao diện chính */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/40 backdrop-blur-xl flex justify-between items-center px-8 h-20 border-b border-white/10 shadow-lg">
        <span className="text-xl font-bold tracking-tighter text-white uppercase font-['Plus_Jakarta_Sans']">OasisVote</span>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
          <span className="material-symbols-outlined text-teal-400 text-sm">account_balance_wallet</span>
          <span className="text-white text-xs font-mono">0x...Nga</span>
        </div>
      </nav>

      <main className={`transition-all duration-500 pt-40 px-8 max-w-4xl mx-auto ${status !== 'none' ? 'blur-md opacity-30 scale-95 pointer-events-none' : ''}`}>
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] shadow-2xl text-center">
          <h1 className="text-4xl font-extrabold font-['Plus_Jakarta_Sans'] mb-6">Hoàn tất biểu quyết</h1>
          <p className="text-slate-400 mb-10 text-lg leading-relaxed">Vui lòng kiểm tra lại các phương án đã chọn trước khi gửi lên mạng lưới Oasis.</p>
          
          <button 
            onClick={handleConfirm}
            className="w-full py-5 bg-teal-400 text-slate-900 font-black rounded-full shadow-[0_0_30px_rgba(60,221,199,0.3)] hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest"
          >
            Xác nhận giao dịch
          </button>
        </div>
      </main>

      {/* --- HỆ THỐNG MODAL --- */}
      {status !== 'none' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0d1c2e]/90 backdrop-blur-md animate-in fade-in duration-300">
          
          <div className={`relative w-full max-w-md bg-[#111c2d] rounded-[2.5rem] border p-12 flex flex-col items-center text-center shadow-2xl transition-all duration-500 
            ${status === 'error' ? 'border-red-500/30 shadow-[0_0_50px_rgba(186,26,26,0.2)]' : 'border-white/10'}`}>
            
            {/* 1. MODAL: ĐANG CHỜ XÁC MINH VÍ */}
            {status === 'waiting' && (
              <div className="animate-in zoom-in duration-300">
                <div className="relative mb-10 mx-auto w-24 h-24">
                  <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center border border-teal-400/30 shadow-[0_0_30px_rgba(60,221,199,0.2)]">
                    <span className="material-symbols-outlined text-teal-400 text-5xl">shield_person</span>
                  </div>
                  <div className="absolute inset-x-0 inset-y-0 -m-3 border-t-2 border-teal-400 rounded-full animate-spin"></div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4 font-['Plus_Jakarta_Sans']">Đang chờ xác minh ví...</h2>
                <p className="text-slate-400 text-sm">Vui lòng mở MetaMask và xác nhận yêu cầu ký tên.</p>
              </div>
            )}

            {/* 2. MODAL: GIAO DỊCH THÀNH CÔNG */}
            {status === 'success' && (
              <div className="animate-in zoom-in duration-500 w-full">
                <div className="relative mb-10 inline-block">
                  <div className="bg-[#005f54] border border-teal-400/30 w-28 h-28 rounded-3xl flex items-center justify-center rotate-3 shadow-[0_0_30px_rgba(60,221,199,0.3)]">
                    <span className="material-symbols-outlined text-6xl text-teal-400" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-slate-900 rounded-full p-2 border-4 border-[#0d1c2e]">
                    <span className="material-symbols-outlined text-teal-400 font-bold">check</span>
                  </div>
                </div>
                <h2 className="text-4xl font-black text-white mb-4 font-['Plus_Jakarta_Sans'] tracking-tight">THÀNH CÔNG!</h2>
                <p className="text-slate-400 text-sm mb-10 leading-relaxed">Giao dịch của Nga đã được xác thực và gửi đi thành công.</p>
                <button 
                  onClick={triggerError} 
                  className="w-full py-5 bg-teal-400 text-slate-900 font-black rounded-full hover:scale-105 transition-all uppercase tracking-widest text-sm"
                >
                  Đóng & Xem kết quả
                </button>
              </div>
            )}

            {/* 3. MODAL: GIAO DỊCH KHÔNG THÀNH CÔNG (LỖI MẠNG) */}
            {status === 'error' && (
              <div className="animate-in zoom-in duration-300 w-full">
                <div className="relative mb-10 mx-auto w-24 h-24 flex items-center justify-center bg-red-600/10 rounded-full border-2 border-red-500/50 shadow-[0_0_30px_rgba(186,26,26,0.2)]">
                  <span className="material-symbols-outlined text-red-500 text-5xl">close</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4 font-['Plus_Jakarta_Sans']">Giao dịch không thành công</h2>
                <p className="text-slate-400 text-sm mb-10 leading-relaxed">Đã xảy ra lỗi mạng trong quá trình cập nhật trạng thái cuối cùng. Vui lòng thử lại.</p>
                <div className="flex flex-col gap-3 w-full">
                  <button onClick={() => setStatus('waiting')} className="w-full py-4 bg-slate-700 text-white font-bold rounded-full hover:bg-slate-600 transition-all">Thử lại giao dịch</button>
                  <button onClick={() => setStatus('none')} className="text-xs text-slate-500 hover:text-white uppercase tracking-widest transition-colors font-bold mt-2">Hủy bỏ</button>
                </div>
                <div className="mt-10 pt-6 border-t border-white/5 opacity-40">
                  <p className="text-[10px] font-bold tracking-[0.3em] uppercase">Error Code: VX-502-TIMEOUT</p>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default OasisVoteFinalPage;