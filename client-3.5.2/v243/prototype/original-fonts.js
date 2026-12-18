(()=>{
const smallTitles = '.dir-L .next .nm, .dir-L .lrow .nm';
const available = new Set(UI_CHARS);
function chooseFont(title) {
  title.classList.toggle('verdance-small', [...title.textContent.trim()].every(char => available.has(char)));
}
function update(root) {
  if (root.matches(smallTitles)) chooseFont(root);
  root.querySelectorAll(smallTitles).forEach(chooseFont);
}
if(!document.body)return;
update(document.body);
new MutationObserver(records => {
  for (const record of records) {
    const parent = record.target.nodeType === 1 ? record.target : record.target.parentElement;
    const title = parent?.closest(smallTitles);
    if (title) chooseFont(title);
    for (const node of record.addedNodes) if (node.nodeType === 1) update(node);
  }
}).observe(document.body, {subtree: true, childList: true, characterData: true});

})()
