// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

document.addEventListener('selectstart',function(e){
 if(e.target instanceof Element&&e.target.closest('input,textarea,[contenteditable="true"]'))return;
 e.preventDefault();
});
document.addEventListener('dblclick',function(e){
 if(e.target instanceof Element&&e.target.closest('input,textarea,[contenteditable="true"]'))return;
 const selection=window.getSelection();if(selection&&!selection.isCollapsed)selection.removeAllRanges();
});
