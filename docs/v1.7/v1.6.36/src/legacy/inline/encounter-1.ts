// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

function startupFailure(message){
 if(self!==parent && parent.shakudo?.fail)parent.shakudo.fail(message);
}
window.addEventListener("error",e=>{if(e.target===window||(e.target?.tagName==="SCRIPT"&&e.target.dataset.optional!=="true"))startupFailure(e.message||("戦闘スクリプトの読込失敗: "+(e.target?.src||"module")));},true);
window.addEventListener("unhandledrejection",e=>startupFailure(e.reason?.message||"初期化エラー"));
