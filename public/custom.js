// 使用 window.onload 和 setTimeout 双保险，确保 DOM 完全就绪
window.onload = function() {
  setTimeout(function() {
    // 检查当前标签页里有没有“看过了”的记录
    if (!sessionStorage.getItem('introPlayed')) {
      // 没有记录，就加上播放类名
      document.body.classList.add('play-intro');
      // 立刻记下：看过了！
      sessionStorage.setItem('introPlayed', 'true');
    }
  }, 100); // 延迟 100ms，给模板渲染留出时间
};
