// Layout Component - Window Global
window.LayoutComponent = function() {
  return React.createElement('div', { className: 'layout' },
    React.createElement('header', { className: 'header' },
      React.createElement('div', { className: 'header-content' },
        React.createElement('div', { className: 'logo' },
          React.createElement('h1', null, '政协委员通'),
          React.createElement('span', { className: 'subtitle' }, '政协信息化服务平台')
        ),
        React.createElement('nav', { className: 'main-nav' },
          React.createElement('a', { href: '#/', className: 'nav-link', 'data-route': '/' }, '首页'),
          React.createElement('a', { href: '#/member-home', className: 'nav-link', 'data-route': '/member-home' }, '委员之家'),
          React.createElement('a', { href: '#/street-groups', className: 'nav-link', 'data-route': '/street-groups' }, '街道委员小组'),
          React.createElement('a', { href: '#/sector-overview', className: 'nav-link', 'data-route': '/sector-overview' }, '界别基本情况'),
          React.createElement('a', { href: '#/performance', className: 'nav-link', 'data-route': '/performance' }, '委员履职平台'),
          React.createElement('a', { href: '#/member-list', className: 'nav-link', 'data-route': '/member-list' }, '委员名单'),
          React.createElement('a', { href: '#/photos', className: 'nav-link', 'data-route': '/photos' }, '活动照片')
        )
      )
    ),
    React.createElement('main', { className: 'main-content' },
      React.createElement('div', { id: 'page-content' })
    ),
    React.createElement('footer', { className: 'footer' },
      React.createElement('div', { className: 'footer-content' },
        React.createElement('p', null, '© 2026 政协委员通 - 政协信息化服务平台'),
        React.createElement('p', { className: 'footer-info' }, '版权所有 | 技术支持：政协信息中心')
      )
    )
  );
};
