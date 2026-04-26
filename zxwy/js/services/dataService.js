// Data Service
window.dataService = {
  fetchMembersBySector: function() {
    return Promise.resolve(window.MEMBERS_DATA.sectors);
  },

  fetchMembersByStreet: function() {
    return Promise.resolve(window.MEMBERS_DATA.streets);
  },

  fetchMembersBySpecialCommittee: function() {
    return Promise.resolve(window.MEMBERS_DATA.specialCommittees);
  },

   fetchPerformanceData: function() {
     // 加载履职平台JSON数据
     if (window.PERFORMANCE_DATA) {
       return Promise.resolve(window.PERFORMANCE_DATA);
     }
     // Fallback to placeholder data
     return Promise.resolve({
       title: '上城区政协委员工作室履职平台',
       overview: '上城区政协按照"向基层延伸覆盖"和"不建机构建机制"工作要求，坚持党建引领，强化委员工作室"三位一体"建设...',
       statistics: { total_studios: 50, coverage: '履职平台街道委员小组全覆盖' },
       studios: []
     });
   },

  getUnique: function(arr, key) {
    return [...new Set(arr.map(item => item[key]).filter(val => val != null))];
  }
};
