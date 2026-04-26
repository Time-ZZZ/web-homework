// Member Home Page (委员之家)
window.MemberHomePage = function() {
  const [members, setMembers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    dataService.fetchMembersBySector().then(data => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  if (loading) return React.createElement('div', { className: 'loading-state' }, '加载中...');

  const sectors = dataService.getUnique(members, '界别');

  return React.createElement('div', { className: 'member-home fade-in' },
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '委员之家'),
      React.createElement('p', null, '展示全体政协委员信息，促进委员之间的交流与联系')
    ),
    React.createElement('div', { className: 'stats-overview' },
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, members.length),
        React.createElement('span', { className: 'overview-label' }, '委员总数')
      ),
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, sectors.length),
        React.createElement('span', { className: 'overview-label' }, '界别数量')
      )
    ),
    React.createElement('section', { className: 'sectors-section' },
      React.createElement('h2', null, '按界别浏览'),
      React.createElement('div', { className: 'sectors-grid' },
        sectors.map((sector, index) => {
          const sectorMembers = members.filter(m => m.界别 === sector);
          return React.createElement('div', { key: index, className: 'sector-card' },
            React.createElement('h3', null, sector),
            React.createElement('p', { className: 'sector-count' }, sectorMembers.length + ' 名委员'),
            React.createElement('ul', { className: 'sector-members' },
              sectorMembers.slice(0, 5).map((member, i) =>
                React.createElement('li', { key: i },
                  React.createElement('span', { className: 'member-name' }, member.姓名),
                  React.createElement('span', { className: 'member-title' }, member.现工作单位及职务)
                )
              ),
              sectorMembers.length > 5 &&
                React.createElement('li', { className: 'more-members' }, '...还有 ' + (sectorMembers.length - 5) + ' 人')
            )
          );
        })
      )
    )
  );
};
