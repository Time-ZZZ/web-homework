// Photo Data - 政协委员通活动照片
// 2026-04-25 更新：分类使用文件夹中的实际名称（去掉数字前缀）
// 共8个分类：中共、经济、群团、台办、文旅、教育、卫健、民政
window.PHOTOS_DATA = [
  // ========== 中共 ==========
  { id: 1, category: '中共', title: '2022.12.06 中共区委委员交流活动', folder: '1中共', file: '2022.12.06 中共区委委员交流活动.webp', emoji: '💼' },
  { id: 2, category: '中共', title: '2024.02.02 政协十一届三次会议区委小组讨论会', folder: '1中共', file: '2024.02.02 政协十一届三次会议区委小组讨论会.webp', emoji: '📊' },

  // ========== 经济 ==========
  { id: 3, category: '经济', title: '经济界别活动1', folder: '10经济', file: '353cd94f8a4dc02a2e821a5ba8ab043.webp', emoji: '💼' },
  { id: 4, category: '经济', title: '经济界别活动2', folder: '10经济', file: '619ee9289835d103c435f174c1e0cff.webp', emoji: '📊' },

  // ========== 群团 ==========
  { id: 5, category: '群团', title: '群团界别开展"品宋韵文化 做精致女人"三八节活动', folder: '5quntuan', file: 'group_activity_women_day.webp', emoji: '🏛️' },
  { id: 6, category: '群团', title: '政协一届三次会议，群团界别、民政界别合影', folder: '5quntuan', file: 'group_joint_meeting_photo.webp', emoji: '👥' },

  // ========== 台办 ==========
  { id: 7, category: '台办', title: '台办界别活动1', folder: '8台办', file: 'WechatIMG31.webp', emoji: '📸' },
  { id: 8, category: '台办', title: '台办界别活动2', folder: '8台办', file: 'WechatIMG32.webp', emoji: '📷' },
  { id: 9, category: '台办', title: '台办界别活动3', folder: '8台办', file: 'WechatIMG33.webp', emoji: '🎤' },

  // ========== 文旅 ==========
  { id: 10, category: '文旅', title: '开展读书会', folder: '16wenlv', file: 'travel_reading_meeting.webp', emoji: '🎨' },
  { id: 11, category: '文旅', title: '针对德寿宫周边情况进行座谈', folder: '16wenlv', file: 'travel_de_shou_palace_discussion.webp', emoji: '📷' },

  // ========== 教育 ==========
  { id: 12, category: '教育', title: '教育界别活动1', folder: '12教育', file: '2f41c28d4b53804fb60bb6ef196c54a4.webp', emoji: '📚' },
  { id: 13, category: '教育', title: '教育界别活动2', folder: '12教育', file: 'IMG_2126.webp', emoji: '🎓' },

  // ========== 卫健 ==========
  { id: 14, category: '卫健', title: '卫健界别健康义诊1', folder: '13卫健', file: 'IMG20240527105848.webp', emoji: '🔬' },
  { id: 15, category: '卫健', title: '卫健界别健康义诊2', folder: '13卫健', file: 'IMG20240527161315.webp', emoji: '🔭' },
  // HEIC格式文件部分浏览器不支持，跳过

  // ========== 民政 ==========
  { id: 16, category: '民政', title: '民政界别活动1', folder: '15民政', file: 'IMG_20240315_085702.webp', emoji: '⚽' },
  { id: 17, category: '民政', title: '民政界别活动2', folder: '15民政', file: 'IMG_20240618_095251.webp', emoji: '🏀' }
];

console.log('政协委员通 - 照片数据加载完成 (' + window.PHOTOS_DATA.length + ' 条活动照片)');
