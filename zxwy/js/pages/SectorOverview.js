// Sector Overview Page (界别基本情况)
window.SectorOverviewPage = function() {
  const [members, setMembers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedSector, setSelectedSector] = React.useState(null);

  React.useEffect(() => {
    dataService.fetchMembersBySector().then(data => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  if (loading) return React.createElement('div', { className: 'loading-state' }, '加载中...');

  const sectors = dataService.getUnique(members, '界别');
  const partyCounts = {
    中共: members.filter(m => m.党派 === '中共').length,
    其他: members.filter(m => m.党派 !== '中共').length
  };
  const genderCounts = {
    男: members.filter(m => m.性别 === '男').length,
    女: members.filter(m => m.性别 === '女').length
  };

  return React.createElement('div', { className: 'sector-overview fade-in' },
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '界别基本情况'),
      React.createElement('p', null, '政协委员按界别分类统计')
    ),
    React.createElement('div', { className: 'overview-stats' },
      [
        { label: '界别数量', value: sectors.length },
        { label: '中共党员', value: partyCounts.中共 },
        { label: '非中共', value: partyCounts.其他 },
        { label: '男性委员', value: genderCounts.男 },
        { label: '女性委员', value: genderCounts.女 }
      ].map((stat, i) =>
        React.createElement('div', { key: i, className: 'stat-box' },
          React.createElement('h3', null, stat.label),
          React.createElement('span', { className: 'stat-value' }, stat.value)
        )
      )
    ),
    React.createElement('section', { className: 'sectors-display' },
      React.createElement('h2', null, '各界别委员分布'),
      React.createElement('div', { className: 'sectors-chart' },
        sectors.map((sector, index) => {
          const count = members.filter(m => m.界别 === sector).length;
          const percentage = ((count / members.length) * 100).toFixed(1);
          return React.createElement('div', {
            key: index,
            className: 'sector-bar-item',
            onClick: () => setSelectedSector(selectedSector === sector ? null : sector)
          },
            React.createElement('div', { className: 'sector-bar-label' },
              React.createElement('span', { className: 'sector-name' }, sector),
              React.createElement('span', { className: 'sector-stats' }, count + '人 (' + percentage + '%)')
            ),
            React.createElement('div', { className: 'sector-bar-bg' },
              React.createElement('div', {
                className: 'sector-bar-fill',
                style: { width: percentage + '%' }
              })
            )
          );
        })
      )
    ),
    selectedSector &&
      React.createElement('section', { className: 'sector-detail' },
        React.createElement('h2', null, selectedSector + '界别委员详情'),
        React.createElement('button', { className: 'close-btn', onClick: () => setSelectedSector(null) }, '×'),
        React.createElement('div', { className: 'members-grid' },
          members.filter(m => m.界别 === selectedSector).map((member, i) =>
            React.createElement('div', { key: i, className: 'member-card' },
              React.createElement('div', { className: 'member-info' },
                React.createElement('h4', null, member.姓名),
                React.createElement('p', { className: 'member-party' }, member.党派),
                React.createElement('p', { className: 'member-gender' }, member.性别),
                React.createElement('p', { className: 'member-workunit' }, member.现工作单位及职务)
              )
            )
          )
        )
      )
  );
};
