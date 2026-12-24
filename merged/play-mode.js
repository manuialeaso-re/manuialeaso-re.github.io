'use strict';

window.LineagePlayMode = (() => {
  const url = new URL(location.href);
  let loaded = false;
  document.addEventListener('DOMContentLoaded', () => { loaded = true; }, {once:true});
  if (url.searchParams.get('selectCharacter') === '1') {
    url.searchParams.delete('selectCharacter');
    history.replaceState(history.state, '', url.href);
    const open = () => window.openLoadSelect();
    if (loaded) open(); else document.addEventListener('DOMContentLoaded', open, {once:true});
  }
  return {start: () => openLoadSelect()};
})();
