// 直接用立即执行函数，不给页面任何反应的时间
(function() {
  // 检查有没有“看过”的记录
  if (!sessionStorage.getItem('introPlayed')) {
    // 没有记录，直接给 body 加上播放类名
    document.body.classList.add('play-intro');
    // 立刻记下：看过了！
    sessionStorage.setItem('introPlayed', 'true');
  }
})();
