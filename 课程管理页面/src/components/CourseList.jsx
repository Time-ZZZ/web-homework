import { useState, useCallback } from 'react';
import './CourseList.css';

function CourseList({ courses, onDeleteCourse, onUpdateCourse }) {
  const [studyingId, setStudyingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', description: '' });

  // 使用 useCallback 优化学习按钮事件处理函数
  const handleStudy = useCallback((courseId, courseName) => {
    // 弹出提示
    alert(`正在学习 ${courseName}`);
    setStudyingId(courseId);
    setTimeout(() => setStudyingId(null), 2000);
  }, []);

  // 使用 useCallback 优化删除按钮事件处理函数
  const handleDelete = useCallback((courseId) => {
    onDeleteCourse(courseId);
  }, [onDeleteCourse]);

  // 开始编辑
  const handleEditStart = useCallback((course) => {
    setEditingId(course.id);
    setEditForm({ name: course.name, description: course.description });
  }, []);

  // 取消编辑
  const handleEditCancel = useCallback(() => {
    setEditingId(null);
    setEditForm({ name: '', description: '' });
  }, []);

  // 保存编辑
  const handleEditSave = useCallback((courseId) => {
    if (!editForm.name.trim() || !editForm.description.trim()) {
      return;
    }
    onUpdateCourse({
      id: courseId,
      name: editForm.name.trim(),
      description: editForm.description.trim()
    });
    setEditingId(null);
    setEditForm({ name: '', description: '' });
  }, [editForm, onUpdateCourse]);

  if (courses.length === 0) {
    return (
      <div className="course-list-empty">
        <div className="empty-icon">📚</div>
        <p className="empty-text">暂无课程，请添加课程</p>
      </div>
    );
  }

  return (
    <div className="course-list-container">
      <h2 className="list-title">课程列表</h2>
      <div className="course-grid">
        {courses.map((course, index) => (
          <div 
            key={course.id} 
            className="course-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {editingId === course.id ? (
              // 编辑模式
              <div className="edit-form">
                <input
                  type="text"
                  className="edit-input"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="课程名称"
                />
                <textarea
                  className="edit-textarea"
                  value={editForm.description}
                  onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="课程简介"
                  rows={3}
                />
                <div className="edit-actions">
                  <button 
                    className="save-button"
                    onClick={() => handleEditSave(course.id)}
                  >
                    保存
                  </button>
                  <button 
                    className="cancel-button"
                    onClick={handleEditCancel}
                  >
                    取消
                  </button>
                </div>
              </div>
            ) : (
              // 显示模式
              <>
                <div className="course-header">
                  <h3 className="course-name">{course.name}</h3>
                  <div className="course-actions-header">
                    <button 
                      className="edit-button"
                      onClick={() => handleEditStart(course)}
                      title="编辑课程"
                    >
                      ✏️
                    </button>
                    <button 
                      className="delete-button"
                      onClick={() => handleDelete(course.id)}
                      title="删除课程"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <p className="course-description">{course.description}</p>
                <div className="course-actions">
                  <button 
                    className={`study-button ${studyingId === course.id ? 'studying' : ''}`}
                    onClick={() => handleStudy(course.id, course.name)}
                  >
                    {studyingId === course.id ? '学习中...' : '开始学习'}
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseList;
