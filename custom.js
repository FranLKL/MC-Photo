// 使用了 window.addEventListener('load') 确保页面完全加载后再执行
window.addEventListener('load', function() {
  // 检查有没有“看过”的记录
  if (!sessionStorage.getItem('introPlayed')) {
    // 没有记录，就给 body 加上播放类名
    document.body.classList.add('play-intro');
    // 立刻记下：看过了！
    sessionStorage.setItem('introPlayed', 'true');
  }
});
