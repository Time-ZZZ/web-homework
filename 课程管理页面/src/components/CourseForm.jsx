import { useState, useRef, useEffect } from 'react';
import './CourseForm.css';

function CourseForm({ onAddCourse }) {
  const [courseName, setCourseName] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [error, setError] = useState('');
  const [justAdded, setJustAdded] = useState(false);
  
  // 使用 useRef 实现添加课程后输入框自动聚焦
  const nameInputRef = useRef(null);

  // 监听 justAdded 变化，当刚添加完课程时聚焦输入框
  useEffect(() => {
    if (justAdded) {
      nameInputRef.current?.focus();
      setJustAdded(false);
    }
  }, [justAdded]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 输入校验：课程名称不能为空
    if (!courseName.trim()) {
      setError('课程名称不能为空');
      nameInputRef.current?.focus();
      return;
    }
    
    if (!courseDescription.trim()) {
      setError('课程简介不能为空');
      return;
    }

    // 添加课程
    onAddCourse({
      id: Date.now(),
      name: courseName.trim(),
      description: courseDescription.trim()
    });

    // 重置表单并标记刚添加完成
    setCourseName('');
    setCourseDescription('');
    setError('');
    setJustAdded(true);
  };

  return (
    <div className="course-form-container">
      <h2 className="form-title">添加新课程</h2>
      <form onSubmit={handleSubmit} className="course-form">
        <div className="form-group">
          <label htmlFor="courseName" className="form-label">
            课程名称
          </label>
          <input
            ref={nameInputRef}
            type="text"
            id="courseName"
            value={courseName}
            onChange={(e) => {
              setCourseName(e.target.value);
              setError('');
            }}
            className="form-input"
            placeholder="请输入课程名称"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="courseDescription" className="form-label">
            课程简介
          </label>
          <textarea
            id="courseDescription"
            value={courseDescription}
            onChange={(e) => {
              setCourseDescription(e.target.value);
              setError('');
            }}
            className="form-textarea"
            placeholder="请输入课程简介"
            rows={4}
          />
        </div>

        {error && <div className="form-error">{error}</div>}

        <button type="submit" className="submit-button">
          添加课程
        </button>
      </form>
    </div>
  );
}

export default CourseForm;
