// Home Page Component
window.HomePage = function() {
  const [stats, setStats] = React.useState({ totalMembers: 0, sectors: 0, streetGroups: 0, specialCommittees: 0 });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    Promise.all([
      dataService.fetchMembersBySector(),
      dataService.fetchMembersByStreet(),
      dataService.fetchMembersBySpecialCommittee()
    ]).then(([sectorData, streetData, committeeData]) => {
      const sectors = dataService.getUnique(sectorData, '界别');
      const streetGroups = dataService.getUnique(streetData, '街道委员小组');
      const specialCommittees = dataService.getUnique(committeeData, '专门委员会');

      setStats({
        totalMembers: sectorData.length,
        sectors: sectors.length,
        streetGroups: streetGroups.length,
        specialCommittees: specialCommittees.length
      });
      setLoading(false);
    });
  }, []);

  const features = [
    { title: '委员之家', description: '查看政协委员信息，了解委员详情', icon: '👥', link: '/member-home' },
    { title: '街道委员小组', description: '街道层面的政协委员组织架构', icon: '🏢', link: '/street-groups' },
    { title: '界别基本情况', description: '不同界别的委员分布情况', icon: '📊', link: '/sector-overview' },
    { title: '委员履职平台', description: '政协委员履职情况和工作室展示', icon: '⭐', link: '/performance' },
    { title: '委员名单', description: '完整的政协委员名录查询', icon: '📋', link: '/member-list' },
    { title: '活动照片', description: '政协活动精彩瞬间回顾', icon: '📷', link: '/photos' }
  ];

  return React.createElement('div', { className: 'home fade-in' },
    React.createElement('section', { className: 'hero' },
      React.createElement('div', { className: 'hero-content' },
        React.createElement('h1', null, '欢迎使用政协委员通'),
        React.createElement('p', { className: 'hero-subtitle' }, '政协信息化服务平台 · 便捷查询 · 高效履职')
      )
    ),
    React.createElement('section', { className: 'stats-section' },
      React.createElement('div', { className: 'stats-container' },
        loading
          ? React.createElement('div', { className: 'loading-state' }, '加载中...')
          : [
              { num: stats.totalMembers, label: '政协委员总数' },
              { num: stats.sectors, label: '界别数量' },
              { num: stats.streetGroups, label: '街道委员小组' },
              { num: stats.specialCommittees, label: '专委会数量' }
            ].map((stat, i) =>
              React.createElement('div', { key: i, className: 'stat-card' },
                React.createElement('span', { className: 'stat-number' }, stat.num),
                React.createElement('span', { className: 'stat-label' }, stat.label)
              )
            )
      )
    ),
    React.createElement('section', { className: 'features-section' },
      React.createElement('h2', null, '功能模块'),
      React.createElement('div', { className: 'features-grid' },
        features.map((feature, i) =>
          React.createElement('a', {
            key: i,
            href: '#' + feature.link,
            className: 'feature-card',
            onClick: (e) => { e.preventDefault(); navigateTo(feature.link); }
          },
            React.createElement('span', { className: 'feature-icon' }, feature.icon),
            React.createElement('h3', null, feature.title),
            React.createElement('p', null, feature.description),
            React.createElement('span', { className: 'feature-link' }, '进入 →')
          )
        )
      )
    ),
    React.createElement('section', { className: 'announcements-section' },
      React.createElement('h2', null, '最新公告'),
      React.createElement('div', { className: 'announcements-list' },
        [
          { date: '2026-04-25', text: '关于召开政协会议的通知' },
          { date: '2026-04-20', text: '政协委员履职培训报名开始' },
          { date: '2026-04-15', text: '新委员工作室揭牌仪式预告' }
        ].map((ann, i) =>
          React.createElement('div', { key: i, className: 'announcement-item' },
            React.createElement('span', { className: 'ann-date' }, ann.date),
            React.createElement('span', { className: 'ann-text' }, ann.text)
          )
        )
      )
    )
  );
};
