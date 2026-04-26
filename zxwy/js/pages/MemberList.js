// Member List Page (委员名单)
window.MemberListPage = function() {
  const [members, setMembers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterSector, setFilterSector] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 20;

  React.useEffect(() => {
    dataService.fetchMembersBySector().then(data => {
      setMembers(data);
      setLoading(false);
    });
  }, []);

  const sectors = React.useMemo(() => dataService.getUnique(members, '界别'), [members]);

  const filteredMembers = React.useMemo(() => {
    return members.filter(member => {
      const matchesSearch = member.姓名.includes(searchTerm) || member.现工作单位及职务.includes(searchTerm);
      const matchesSector = filterSector ? member.界别 === filterSector : true;
      return matchesSearch && matchesSector;
    });
  }, [members, searchTerm, filterSector]);

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const paginatedMembers = filteredMembers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (loading) return React.createElement('div', { className: 'loading-state' }, '加载中...');

  return React.createElement('div', { className: 'member-list fade-in' },
    React.createElement('header', { className: 'page-header' },
      React.createElement('h1', null, '委员名单'),
      React.createElement('p', null, '完整政协委员名录查询')
    ),
    React.createElement('div', { className: 'filters-section' },
      React.createElement('div', { className: 'search-box' },
        React.createElement('input', {
          type: 'text',
          placeholder: '搜索委员姓名或单位...',
          value: searchTerm,
          onChange: (e) => { setSearchTerm(e.target.value); setCurrentPage(1); }
        })
      ),
      React.createElement('div', { className: 'filter-select' },
        React.createElement('select', {
          value: filterSector,
          onChange: (e) => { setFilterSector(e.target.value); setCurrentPage(1); }
        },
          React.createElement('option', { value: '' }, '所有界别'),
          sectors.map((sector, i) => React.createElement('option', { key: i, value: sector }, sector))
        )
      ),
      React.createElement('div', { className: 'results-count' }, '共 ' + filteredMembers.length + ' 条记录')
    ),
    React.createElement('div', { className: 'table-container' },
      React.createElement('table', { className: 'members-table' },
        React.createElement('thead', null,
          React.createElement('tr', null,
            React.createElement('th', null, '序号'),
            React.createElement('th', null, '姓名'),
            React.createElement('th', null, '界别'),
            React.createElement('th', null, '性别'),
            React.createElement('th', null, '党派'),
            React.createElement('th', null, '工作单位及职务')
          )
        ),
        React.createElement('tbody', null,
          paginatedMembers.map((member, i) =>
            React.createElement('tr', { key: i },
              React.createElement('td', null, member.序号),
              React.createElement('td', { className: 'name-cell' }, member.姓名),
              React.createElement('td', null, React.createElement('span', { className: 'sector-badge' }, member.界别)),
              React.createElement('td', null, member.性别),
              React.createElement('td', null, member.党派),
              React.createElement('td', { className: 'workunit-cell' }, member.现工作单位及职务)
            )
          )
        )
      )
    ),
    totalPages > 1 && React.createElement('div', { className: 'pagination' },
      React.createElement('button', {
        onClick: () => setCurrentPage(p => Math.max(1, p - 1)),
        disabled: currentPage === 1
      }, '上一页'),
      React.createElement('span', { className: 'page-info' }, '第 ' + currentPage + ' / ' + totalPages + ' 页'),
      React.createElement('button', {
        onClick: () => setCurrentPage(p => Math.min(totalPages, p + 1)),
        disabled: currentPage === totalPages
      }, '下一页')
    )
  );
};
