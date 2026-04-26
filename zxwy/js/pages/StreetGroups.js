// Street Groups Page (街道委员小组)
window.StreetGroupsPage = function() {
  const [members, setMembers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedGroup, setSelectedGroup] = React.useState(null);

  React.useEffect(() => {
    dataService.fetchMembersByStreet().then(data => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  if (loading) return React.createElement('div', { className: 'loading-state' }, '加载中...');

  // 过滤掉街道为null的记录，并按街道分组排序
  const validMembers = members.filter(m => m.街道委员小组 != null);
  const streetGroups = dataService.getUnique(validMembers, '街道委员小组').sort();

  return React.createElement('div', { className: 'street-groups fade-in' },
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '街道委员小组'),
      React.createElement('p', null, '按街道组织架构查看政协委员分布')
    ),
    React.createElement('div', { className: 'stats-overview' },
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, validMembers.length),
        React.createElement('span', { className: 'overview-label' }, '委员总数')
      ),
      React.createElement('div', { className: 'overview-card' },
        React.createElement('span', { className: 'overview-number' }, streetGroups.length),
        React.createElement('span', { className: 'overview-label' }, '街道小组')
      )
    ),
    React.createElement('div', { className: 'groups-container' },
      React.createElement('aside', { className: 'groups-sidebar' },
        React.createElement('h3', null, '街道小组列表'),
        React.createElement('ul', { className: 'groups-list' },
          streetGroups.map((group, index) => {
            const count = validMembers.filter(m => m.街道委员小组 === group).length;
            return React.createElement('li', {
              key: index,
              className: selectedGroup === group ? 'group-item active' : 'group-item',
              onClick: () => setSelectedGroup(group)
            },
              React.createElement('span', { className: 'group-name' }, group),
              React.createElement('span', { className: 'group-count' }, count + '人')
            );
          })
        )
      ),
      React.createElement('main', { className: 'groups-detail' },
        selectedGroup
          ? React.createElement('div', { className: 'detail-panel' },
              React.createElement('h2', null, selectedGroup),
              React.createElement('div', { className: 'members-table-container' },
                React.createElement('table', { className: 'members-table' },
                  React.createElement('thead', null,
                    React.createElement('tr', null,
                      React.createElement('th', null, '序号'),
                      React.createElement('th', null, '姓名'),
                      React.createElement('th', null, '性别'),
                      React.createElement('th', null, '党派'),
                      React.createElement('th', null, '工作单位及职务')
                    )
                  ),
                  React.createElement('tbody', null,
                    validMembers.filter(m => m.街道委员小组 === selectedGroup).map((member, i) =>
                      React.createElement('tr', { key: i },
                        React.createElement('td', null, member.序号),
                        React.createElement('td', { className: 'name-cell' }, member.姓名),
                        React.createElement('td', null, member.性别),
                        React.createElement('td', null, member.党派),
                        React.createElement('td', null, member.现工作单位及职务)
                      )
                    )
                  )
                )
              )
            )
          : React.createElement('div', { className: 'select-prompt' },
              React.createElement('span', { className: 'prompt-icon' }, '👈'),
              React.createElement('p', null, '请从左侧选择一个街道委员小组查看详情')
            )
      )
    )
  );
};
