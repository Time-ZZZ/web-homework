// Performance Platform Page (委员履职平台)
window.PerformancePlatformPage = function() {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedStudio, setSelectedStudio] = React.useState(null);

  React.useEffect(() => {
    dataService.fetchPerformanceData().then(data => {
      setData(data);
      setLoading(false);
    });
  }, []);

  if (loading) return React.createElement('div', { className: 'loading-state' }, '加载中...');

  // 生成渐变色和emoji
  const getStudioStyle = (index) => {
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
      'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      'linear-gradient(135deg, #ff6a88 0%, #ff99ac 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)'
    ];
    const emojis = ['🏢', '👨‍👩‍👧‍👦', '🏥', '🤝', '💝', '🌟', '🎓', '📚', '🏛️', '💼'];
    return { gradient: gradients[index % gradients.length], emoji: emojis[index % emojis.length] };
  };

  // 从JSON获取工作室列表，如果没有则使用默认数据
  const studiosList = (data && data.studios && data.studios.length > 0) ? data.studios : [
    {id: 1, name: '政协湖滨小组委员工作室', leader: '查靖', address: '上城区羊血弄10号'},
    {id: 2, name: '政协清波小组委员工作室', leader: '徐洁', address: '上城区清波街道蔡官巷35号三楼'},
    {id: 3, name: '政协小营小组委员工作室', leader: '冷晓辉', address: '杭州市上城区建国南路98号小营街道办事处'},
    {id: 4, name: '政协望江小组委员工作室', leader: '毛静波', address: '上城区翡翠海岸1幢6号'},
    {id: 5, name: '政协南星小组委员工作室', leader: '游广敏', address: '上城区目术塘创意园2号楼7楼'},
    {id: 6, name: '紫阳街道"三一"委员工作室', leader: '王盈', address: '上城区金钗袋巷79号'}
  ];

  // 履职平台活动照片数据
  const activityPhotos = [
    {
      id: 101,
      title: '育共体阳光行委员工作会 — 小小政协委员青少年模拟政协活动',
      folder: '5. 委员履职平台',
      file: '24 - 育肌体阳光行委员工作会 - 小小政协委员青少年模拟政协活动.webp',
      desc: '青少年模拟政协活动，培养young leaders'
    },
    {
      id: 102,
      title: '紫阳小组委员工作会 — 举办委员工作室法纪融合日活动',
      folder: '5. 委员履职平台',
      file: '15 - 紫阳小组委员工作会 — 举办委员工作室法纪融合日活动.webp',
      desc: '法纪融合日活动，强化纪律意识'
    },
    {
      id: 103,
      title: '特邀委员工作会 — 工作室委员与社区居民代表召开民生座谈会',
      folder: '5. 委员履职平台',
      file: '13 - 特邀委员工作会 — 工作室委员与社区居民代表召开民生座谈会，听取居民关于小区提升、菜场改造、停车难等问题的意见建议.webp',
      desc: '民生座谈会，倾听群众心声'
    },
    {
      id: 104,
      title: '社会福利和保障界别委员工作会 — 残疾人之家义卖活动',
      folder: '5. 委员履职平台',
      file: '8-社会福利和保障界别委员工作会 — 残疾人之家义卖活动.webp',
      desc: '助残义卖活动，传递社会温暖'
    },
    {
      id: 105,
      title: '政协四季青小组委员工作会 — 市区县三级联动专题协商会',
      folder: '5. 委员履职平台',
      file: '5 - 政协四季青小组委员工作会 — 市区县三级联动，召开 \u201C早投快投强科技\u201D 专题协商会.webp',
      desc: '三级联动协商，聚焦科技创新'
    }
  ];

  // 构建图片路径（浏览器会自动处理特殊字符的编码）
  const getImagePath = (photo) => {
    return `assets/${photo.folder}/${photo.file}`;
  };

  return React.createElement('div', { className: 'performance-platform fade-in' },
    // 页面头部
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '委员履职平台'),
      React.createElement('p', null, data && data.overview ? data.overview.substring(0, 100) + '...' : '展示政协委员工作工作室及履职情况')
    ),

    // 统计数据概览
    React.createElement('div', { className: 'stats-overview' },
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, data && data.statistics ? data.statistics.total_studios : 50),
        React.createElement('span', { className: 'overview-label' }, '委员工作室')
      ),
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, '339'),
        React.createElement('span', { className: 'overview-label' }, '服务委员数')
      ),
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, data && data.statistics && data.statistics.star_ratings_2025 ? data.statistics.star_ratings_2025.five_star : 25),
        React.createElement('span', { className: 'overview-label' }, '五星工作室')
      ),
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, '100%'),
        React.createElement('span', { className: 'overview-label' }, '街道覆盖率')
      )
    ),

    // 工作室展示
    React.createElement('section', { className: 'studios-section' },
      React.createElement('h2', null, '工作室展示'),
      React.createElement('div', { className: 'studios-grid' },
        studiosList.map((studio, i) => {
          const style = getStudioStyle(i);
          return React.createElement('div', { key: studio.id || i, className: 'studio-card', onClick: () => setSelectedStudio(studio) },
            React.createElement('div', { className: 'studio-image', style: { background: style.gradient } },
              React.createElement('span', { className: 'studio-emoji' }, style.emoji)
            ),
            React.createElement('div', { className: 'studio-info' },
              React.createElement('h3', null, studio.name),
              React.createElement('p', { className: 'studio-leader' }, studio.leader),
              React.createElement('p', { className: 'studio-address' }, studio.address)
            )
          );
        })
      )
    ),

    // 履职活动照片展示
    React.createElement('section', { className: 'photos-section' },
      React.createElement('h2', null, '履职活动风采'),
      React.createElement('p', { className: 'section-desc' }, '精彩瞬间记录委员履职的点点滴滴'),
      React.createElement('div', { className: 'gallery-grid' },
        activityPhotos.map(photo =>
          React.createElement('div', { key: photo.id, className: 'photo-card' },
            React.createElement('div', { className: 'photo-image-wrapper' },
              React.createElement('img', {
                className: 'photo-image',
                src: getImagePath(photo),
                alt: photo.title,
                loading: 'lazy',
                onError: function(e) {
                  console.warn('图片加载失败:', e.target.src);
                  e.target.style.display = 'none';
                  const placeholder = e.target.parentElement.querySelector('.photo-placeholder');
                  if (placeholder) placeholder.style.display = 'flex';
                }
              }),
              React.createElement('div', { className: 'photo-placeholder', style: { display: 'none' } },
                React.createElement('span', { className: 'photo-emoji' }, '📸')
              )
            ),
            React.createElement('div', { className: 'photo-info' },
              React.createElement('span', { className: 'photo-category' }, '履职平台活动'),
              React.createElement('h4', { className: 'photo-title' }, photo.title)
            )
          )
        )
      )
    ),

    // 工作室详情弹窗
    selectedStudio && React.createElement('div', { className: 'modal-overlay', onClick: () => setSelectedStudio(null) },
      React.createElement('div', { className: 'studio-detail-modal', onClick: e => e.stopPropagation() },
        React.createElement('button', { className: 'close-btn', onClick: () => setSelectedStudio(null) }, '×'),
        React.createElement('h2', null, selectedStudio.name),
        React.createElement('div', { className: 'detail-content' },
          React.createElement('p', null, React.createElement('strong', null, '负责人:'), selectedStudio.leader),
          React.createElement('p', null, React.createElement('strong', null, '地址:'), selectedStudio.address)
        )
      )
    ),

    // 平台说明
    React.createElement('div', { className: 'performance-notice' },
      React.createElement('h3', null, '履职统计说明'),
      React.createElement('p', null, '平台数据持续更新中，2025年五星级工作室25个、四星级17个、三星级4个。完整工作室列表已加载，点击工作室卡片可查看详情。')
    )
  );
};
