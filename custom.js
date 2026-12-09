document.addEventListener('DOMContentLoaded', function() {
  // 如果浏览器记忆里没有“看过开场”的记录
  if (!sessionStorage.getItem('introPlayed')) {
    // 1. 给 body 加上一个特定的类名，用于触发动画
    document.body.classList.add('play-intro');
    // 2. 在浏览器记忆里记下一笔：已经看过了
    sessionStorage.setItem('introPlayed', 'true');
  }
});
