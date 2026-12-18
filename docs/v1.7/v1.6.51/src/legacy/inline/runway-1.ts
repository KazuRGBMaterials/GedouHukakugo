// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.
window.addEventListener('error',e=>parent.shakudo?.fail?.(e.message||'助走点エラー'));window.addEventListener('unhandledrejection',e=>parent.shakudo?.fail?.(String(e.reason||'助走点エラー')));