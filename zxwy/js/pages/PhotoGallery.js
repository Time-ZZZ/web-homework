// Photo Gallery Page (活动照片)
window.PhotoGalleryPage = function() {
  const [selectedCategory, setSelectedCategory] = React.useState('全部');

  // 照片数据 - 按实际文件夹分类
  const allPhotos = [
    // ========== 中共 ==========
    { id: 1, category: '中共', title: '2022.12.06 中共区委委员交流活动', folder: '1中共', file: '2022.12.06 中共区委委员交流活动.webp', emoji: '💼' },
    { id: 2, category: '中共', title: '2024.02.02 政协十一届三次会议区委小组讨论会', folder: '1中共', file: '2024.02.02 政协十一届三次会议区委小组讨论会.webp', emoji: '📊' },

    // ========== 经济 ==========
    { id: 3, category: '经济', title: '经济界别活动1', folder: '10经济', file: '353cd94f8a4dc02a2e821a5ba8ab043.webp', emoji: '💼' },
    { id: 4, category: '经济', title: '经济界别活动2', folder: '10经济', file: '619ee9289835d103c435f174c1e0cff.webp', emoji: '📊' },

    // ========== 群团 ==========
    { id: 5, category: '群团', title: '群团界别开展"品宋韵文化 做精致女人"三八节活动', folder: '5quntuan', file: 'group_activity_women_day.webp', emoji: '🏛️' },
    { id: 6, category: '群团', title: '政协一届三次会议，群团界别、民政界别合影', folder: '5quntuan', file: 'group_joint_meeting_photo.webp', emoji: '👥' },

    // ========== 台办 ==========
    { id: 7, category: '台办', title: '台办界别活动1', folder: '8台办', file: 'WechatIMG31.webp', emoji: '📸' },
    { id: 8, category: '台办', title: '台办界别活动2', folder: '8台办', file: 'WechatIMG32.webp', emoji: '📷' },
    { id: 9, category: '台办', title: '台办界别活动3', folder: '8台办', file: 'WechatIMG33.webp', emoji: '🎤' },

    // ========== 文旅 ==========
    { id: 10, category: '文旅', title: '开展读书会', folder: '16wenlv', file: 'travel_reading_meeting.webp', emoji: '🎨' },
    { id: 11, category: '文旅', title: '针对德寿宫周边情况进行座谈', folder: '16wenlv', file: 'travel_de_shou_palace_discussion.webp', emoji: '📷' },

    // ========== 教育 ==========
    { id: 12, category: '教育', title: '教育界别活动1', folder: '12教育', file: '2f41c28d4b53804fb60bb6ef196c54a4.webp', emoji: '📚' },
    { id: 13, category: '教育', title: '教育界别活动2', folder: '12教育', file: 'IMG_2126.webp', emoji: '🎓' },

    // ========== 卫健 ==========
    { id: 14, category: '卫健', title: '卫健界别健康义诊1', folder: '13卫健', file: 'IMG20240527105848.webp', emoji: '🔬' },
    { id: 15, category: '卫健', title: '卫健界别健康义诊2', folder: '13卫健', file: 'IMG20240527161315.webp', emoji: '🔭' },
    // HEIC格式文件部分浏览器不支持，跳过：IMG_0853.HEIC.webp

    // ========== 民政 ==========
    { id: 16, category: '民政', title: '民政界别活动1', folder: '15民政', file: 'IMG_20240315_085702.webp', emoji: '⚽' },
    { id: 17, category: '民政', title: '民政界别活动2', folder: '15民政', file: 'IMG_20240618_095251.webp', emoji: '🏀' }
  ];

  // 获取分类列表
  const categories = React.useMemo(() => {
    return ['全部', ...dataService.getUnique(allPhotos, 'category')];
  }, []);

  // 筛选照片
  const filteredPhotos = React.useMemo(() => {
    return selectedCategory === '全部'
      ? allPhotos
      : allPhotos.filter(p => p.category === selectedCategory);
  }, [allPhotos, selectedCategory]);

  // 生成随机渐变色（照片加载失败时显示）
  const getRandomGradient = (index) => {
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
      'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    ];
    return gradients[index % gradients.length];
  };

  return React.createElement('div', { className: 'photo-gallery fade-in' },
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '活动照片'),
      React.createElement('p', null, '政协委员活动精彩瞬间')
    ),

    // 照片说明
    React.createElement('div', { className: 'photo-notice' },
      React.createElement('div', { className: 'notice-icon' }, '📷'),
      React.createElement('div', { className: 'notice-content' },
        React.createElement('h3', null, '委员活动照片'),
        React.createElement('p', null, '共展示 ' + allPhotos.length + ' 张委员活动照片，涵盖 ' + (categories.length - 1) + ' 个界别。'),
         React.createElement('p', { className: 'note' }, '如果照片未显示，请检查 assets/photos/ 目录下是否有以下文件夹：中共、经济、群团、台办、文旅、教育、卫健、民政')
      )
    ),

    // 活动照片区域
    React.createElement('section', { className: 'photos-section' },
      React.createElement('h2', null, '活动掠影'),
      React.createElement('div', { className: 'category-filter' },
        categories.map(cat =>
          React.createElement('button', {
            key: cat,
            className: selectedCategory === cat ? 'filter-btn active' : 'filter-btn',
            onClick: () => setSelectedCategory(cat)
          },
            cat + ' (' + (cat === '全部' ? allPhotos.length : allPhotos.filter(p => p.category === cat).length) + ')'
          )
        )
      ),
      React.createElement('div', { className: 'gallery-grid' },
        filteredPhotos.map((photo, index) =>
          React.createElement('div', { key: photo.id, className: 'photo-card' },
            React.createElement('div', { className: 'photo-image-wrapper' },
               // 直接使用相对路径，浏览器自动处理编码
               React.createElement('img', {
                 src: 'assets/photos/' + photo.folder + '/' + photo.file,
                 alt: photo.title,
                 className: 'photo-img',
                 loading: 'lazy',
                 onError: (e) => {
                   console.log('照片加载失败:', photo.folder + '/' + photo.file);
                   e.target.style.display = 'none';
                 }
               }),
              // 占位符（默认隐藏）
              React.createElement('div', {
                className: 'photo-placeholder',
                style: { display: 'none' }
              },
                photo.emoji || '📷'
              )
            ),
            React.createElement('div', { className: 'photo-info' },
              React.createElement('span', { className: 'photo-category' }, photo.category),
              React.createElement('h4', { className: 'photo-title' }, photo.title)
            )
          )
        )
      )
    )
  );
};
