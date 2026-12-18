// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

function startupFailure(message){
 if(self!==parent && parent.shakudo?.fail)parent.shakudo.fail(message);
}
window.addEventListener("error",e=>startupFailure(e.message||"初期化エラー"));
window.addEventListener("unhandledrejection",e=>startupFailure(e.reason?.message||"初期化エラー"));
