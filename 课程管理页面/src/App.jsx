import { useState, useEffect, useCallback, useMemo } from 'react';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import useLocalStorage from './hooks/useLocalStorage';
import useDebounce from './hooks/useDebounce';
import './App.css';

function App() {
  // 使用自定义 Hook 管理 localStorage 中的课程数据
  const [courses, setCourses] = useLocalStorage('courses', [
    {
      id: 1,
      name: 'React 入门教程',
      description: '从零开始学习 React 框架，掌握组件化开发思想，构建现代 Web 应用。'
    },
    {
      id: 2,
      name: 'JavaScript 高级编程',
      description: '深入理解 JavaScript 核心概念，包括闭包、原型链、异步编程等高级主题。'
    },
    {
      id: 3,
      name: 'CSS 动画艺术',
      description: '学习 CSS 动画技术，创造流畅、优雅的网页动画效果，提升用户体验。'
    }
  ]);

  // 搜索关键词状态
  const [searchKeyword, setSearchKeyword] = useState('');
   
  // 使用 useDebounce 处理搜索关键词
  const debouncedKeyword = useDebounce(searchKeyword, 300);

  // 使用 useEffect 在页面加载时读取本地课程数据（已在 useLocalStorage 中实现）
  useEffect(() => {
    console.log('课程数据已从 localStorage 加载');
  }, [courses]);

  // 使用 useCallback 优化添加课程函数
  const handleAddCourse = useCallback((newCourse) => {
    setCourses(prevCourses => [...prevCourses, newCourse]);
  }, [setCourses]);

  // 使用 useCallback 优化删除课程函数
  const handleDeleteCourse = useCallback((courseId) => {
    setCourses(prevCourses => prevCourses.filter(course => course.id !== courseId));
  }, [setCourses]);

  // 使用 useCallback 优化编辑课程函数
  const handleUpdateCourse = useCallback((updatedCourse) => {
    setCourses(prevCourses => 
      prevCourses.map(course => 
        course.id === updatedCourse.id ? updatedCourse : course
      )
    );
  }, [setCourses]);

  // 使用 useMemo 缓存搜索结果
  const filteredCourses = useMemo(() => {
    if (!debouncedKeyword.trim()) {
      return courses;
    }
    const keyword = debouncedKeyword.toLowerCase();
    return courses.filter(course => 
      course.name.toLowerCase().includes(keyword) || 
      course.description.toLowerCase().includes(keyword)
    );
  }, [courses, debouncedKeyword]);

  // 课程数量统计
  const courseCount = courses.length;
  const filteredCount = filteredCourses.length;

  return (
    <div className="app">
      <div className="background-effects">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <header className="app-header">
        <h1 className="app-title">课程管理中心</h1>
        <p className="app-subtitle">管理你的学习旅程</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <CourseForm onAddCourse={handleAddCourse} />
        </section>

        <section className="list-section">
          {/* 搜索框 */}
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="搜索课程名称或简介..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
            {searchKeyword && (
              <button 
                className="search-clear"
                onClick={() => setSearchKeyword('')}
              >
                ×
              </button>
            )}
          </div>

          {/* 课程统计 */}
          <div className="course-stats">
            {searchKeyword ? (
              <span>找到 {filteredCount} / {courseCount} 门课程</span>
            ) : (
              <span>共 {courseCount} 门课程</span>
            )}
          </div>

          <CourseList 
            courses={filteredCourses} 
            onDeleteCourse={handleDeleteCourse}
            onUpdateCourse={handleUpdateCourse}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>数据已自动保存到本地存储</p>
      </footer>
    </div>
  );
}

export default App;
