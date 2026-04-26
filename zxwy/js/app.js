// App.js - Main Application Router & Initialization

// ========== ROUTER ==========
window.navigateTo = function(path) {
  window.location.hash = path;
  renderPage(path);
};

window.renderPage = function(path) {
  const contentElement = document.getElementById('page-content');
  let Component;

  switch(path) {
    case '/':
      Component = window.HomePage;
      break;
    case '/member-home':
      Component = window.MemberHomePage;
      break;
    case '/street-groups':
      Component = window.StreetGroupsPage;
      break;
    case '/sector-overview':
      Component = window.SectorOverviewPage;
      break;
    case '/performance':
      Component = window.PerformancePlatformPage;
      break;
    case '/member-list':
      Component = window.MemberListPage;
      break;
    case '/photos':
      Component = window.PhotoGalleryPage;
      break;
    default:
      Component = window.HomePage;
  }

  ReactDOM.render(React.createElement(Component), contentElement);

  // Update active nav state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-route') === path) {
      link.classList.add('active');
    }
  });
};

// ========== INITIALIZATION ==========
window.addEventListener('DOMContentLoaded', function() {
  // Render layout
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(window.LayoutComponent));

  // Setup navigation click handlers
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
      e.preventDefault();
      const path = e.target.getAttribute('data-route');
      navigateTo(path);
    }
  });

  // Handle hash changes
  window.addEventListener('hashchange', function() {
    const path = window.location.hash.replace('#', '') || '/';
    renderPage(path);
  });

  // Initial page load
  const initialPath = window.location.hash.replace('#', '') || '/';
  renderPage(initialPath);
});
