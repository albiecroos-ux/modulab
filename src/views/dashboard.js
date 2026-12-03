import { state } from '../state.js';
import { sessionState } from '../lib/session.js';
import { escapeHtml } from '../lib/ui.js';

export function renderDashboard() {
  const isAdmin = (sessionState.role || state.profile?.role) === 'admin';
  const statModul = document.getElementById('stat-modul');
  const statTrouble = document.getElementById('stat-troubleshooting');
  if (statModul) statModul.textContent = state.modules.length + ' Modul';
  if (statTrouble) statTrouble.textContent = state.troubleshooting.length + ' Kasus';

  const dashModContainer = document.getElementById('dashboard-module-list');
  if (dashModContainer) {
    if (state.modules.length === 0) {
      dashModContainer.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">Belum ada modul praktikum tersimpan.</div>`;
    } else {
      dashModContainer.innerHTML = state.modules
        .map((m) => {
          const isActive = m.id === state.activeModuleId;
          const id = escapeHtml(m.id);
          const stepsCount = (m.steps || []).length;
          const attCount = (m.attachments || []).length;
          return `
            <div class="mod-dash-card rounded-2xl border p-5 shadow-xs transition-all ${isActive ? 'bg-primary-50 border-primary-500 shadow-sm ring-1 ring-primary-500/20' : 'bg-white border-slate-200 hover:border-primary-300 hover:shadow-md'}">
              <div class="flex items-center justify-between gap-3 mb-3">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-slate-300'}"></span>
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">${isActive ? 'Aktif' : 'Tersedia'}</span>
                </div>
                <span class="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded">${stepsCount} Langkah</span>
              </div>
              <div class="mb-3">
                <h4 class="text-base font-bold text-slate-900 leading-tight mb-1">${escapeHtml(m.title || 'Modul Tanpa Judul')}</h4>
                ${m.goal ? `<p class="text-[11px] text-slate-600 line-clamp-2 leading-relaxed mb-2">${escapeHtml(m.goal)}</p>` : ''}
                <div class="flex items-center gap-2 text-[10px] text-slate-500">
                  ${m.duration ? `<span><i class="fa-regular fa-clock mr-1"></i>${escapeHtml(m.duration)}</span>` : ''}
                  <span>•</span>
                  <span>${attCount} Lampiran</span>
                </div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button onclick="viewContent('module', '${id}')" class="flex-1 min-w-[0] px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-eye"></i> Lihat
                </button>
                <button onclick="selectModuleById('${id}'); switchTab('modul');" class="flex-1 min-w-[0] px-3 py-2.5 rounded-xl ${isActive ? 'bg-primary-600 border-primary-600 text-white hover:bg-primary-700' : 'bg-white border-primary-100 text-primary-600 hover:bg-primary-50'} text-xs font-bold transition flex items-center justify-center gap-1.5">
                  <i class="fa-solid ${isActive ? 'fa-check' : 'fa-file-lines'}"></i> <span>${isActive ? 'Dipilih' : 'Pilih'}</span>
                </button>
                ${isAdmin
                  ? `
                    <button onclick="deleteModuleById('${id}')" class="admin-only px-3 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100 hover:text-rose-700 transition flex items-center justify-center gap-1.5" title="Hapus Modul Ini">
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  `
                  : ''}
              </div>
            </div>
          `;
        })
        .join('');
    }
  }

  const dashTroubleContainer = document.getElementById('dashboard-trouble-list');
  if (dashTroubleContainer) {
    dashTroubleContainer.innerHTML = '';
  }
}
