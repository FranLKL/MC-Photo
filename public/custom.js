document.addEventListener('DOMContentLoaded', function() {
  
  // 如果已经在这个标签页看过了，就直接结束（为了防止无限循环开盲盒）
  if (sessionStorage.getItem('introPlayed')) return;
  sessionStorage.setItem('introPlayed', 'true');

  // 1. 准备你的专属台词库
  const quotes = [
    "☄️ 曾经的那个瞬间你还记得吗？",
    "🎭 世界是属于你的剧场！",
    "✨ 提瓦特的星空永远有你的位置！",
    "☀️ 今天的你也要快来吖！",
    "🖥️ 游戏的最高配置！启动！"
  ];
  
  // 2. 准备随机的渐变颜色库（随机挑选两个颜色配成渐变）
  const colors = [
    "linear-gradient(135deg, #0d0e15, #2a1b38)", // 深邃星空
    "linear-gradient(135deg, #1a0b0b, #4a1515)", // 胡桃红黑
    "linear-gradient(135deg, #0b1622, #144566)", // 芙芙蓝黑
    "linear-gradient(135deg, #1b0f27, #3f1a59)", // 崩铁紫黑
    "linear-gradient(135deg, #0f1c12, #194328)"  // 草神绿黑
  ];

  // 3. 随机抽取一句台词和一个颜色
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  // 4. 召唤黑幕！
  const overlay = document.createElement('div');
  overlay.id = 'intro-overlay';
  overlay.style.background = randomColor;
  overlay.innerHTML = `<span>${randomQuote}</span>`;

  // 把黑幕塞进页面最前方
  document.body.prepend(overlay);

  // 5. 3.5 秒后让大幕拉起并销毁
  setTimeout(function() {
    overlay.classList.add('fade-out');
    // 动画结束后，彻底移除此元素
    setTimeout(function() {
      overlay.remove();
    }, 1200); 
  }, 3500);
});
