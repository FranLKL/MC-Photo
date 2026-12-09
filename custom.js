// 温柔地等待页面在后台稍微准备好一点点，再执行
setTimeout(function() {
  if (!sessionStorage.getItem('introPlayed')) {
    // 给 body 加上播放类名
    document.body.classList.add('play-intro');
    // 立刻记下：看过了！
    sessionStorage.setItem('introPlayed', 'true');
  }
}, 100); // 延迟 0.1 秒执行，给图片加载留出呼吸的空间
