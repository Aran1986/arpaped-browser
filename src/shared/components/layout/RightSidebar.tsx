'use client';

import { useState } from 'react';
import styles from './RightSidebar.module.css';

interface SettingsCategory {
  id: string;
  title: string;
  icon: string;
  items: {
    id: string;
    title: string;
    type: 'toggle' | 'select' | 'color' | 'slider';
    value?: any;
    options?: string[];
  }[];
}

export default function RightSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openCategories, setOpenCategories] = useState<string[]>(['appearance']);
  const [settings, setSettings] = useState<Record<string, any>>({
    darkMode: false,
    language: 'fa',
    theme: '#6366f1',
    fontSize: 100,
    notifications: true,
    sounds: true,
  });
  
  const categories: SettingsCategory[] = [
    {
      id: 'appearance',
      title: 'Ø¸Ø§Ù‡Ø±',
      icon: 'ðŸŽ¨',
      items: [
        { id: 'darkMode', title: 'Ø­Ø§Ù„Øª ØªØ§Ø±ÛŒÚ©', type: 'toggle' },
        { id: 'theme', title: 'Ø±Ù†Ú¯ Ø§ØµÙ„ÛŒ', type: 'color' },
        { id: 'fontSize', title: 'Ø§Ù†Ø¯Ø§Ø²Ù‡ ÙÙˆÙ†Øª', type: 'slider' },
      ]
    },
    {
      id: 'general',
      title: 'Ø¹Ù…ÙˆÙ…ÛŒ',
      icon: 'âš™ï¸',
      items: [
        { id: 'language', title: 'Ø²Ø¨Ø§Ù†', type: 'select', options: ['fa', 'en', 'ar'] },
        { id: 'notifications', title: 'Ø§Ø¹Ù„Ø§Ù†â€ŒÙ‡Ø§', type: 'toggle' },
        { id: 'sounds', title: 'ØµØ¯Ø§Ù‡Ø§', type: 'toggle' },
      ]
    },
    {
      id: 'privacy',
      title: 'Ø­Ø±ÛŒÙ… Ø®ØµÙˆØµÛŒ',
      icon: 'ðŸ”’',
      items: [
        { id: 'profileVisibility', title: 'Ù†Ù…Ø§ÛŒØ´ Ù¾Ø±ÙˆÙØ§ÛŒÙ„', type: 'toggle' },
        { id: 'dataSharing', title: 'Ø§Ø´ØªØ±Ø§Ú© Ø¯Ø§Ø¯Ù‡', type: 'toggle' },
      ]
    },
  ];
  
  const toggleCategory = (categoryId: string) => {
    setOpenCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };
  
  const handleSettingChange = (id: string, value: any) => {
    setSettings(prev => ({ ...prev, [id]: value }));
  };
  
  const renderSetting = (item: any) => {
    switch (item.type) {
      case 'toggle':
        return (
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={settings[item.id] || false}
              onChange={(e) => handleSettingChange(item.id, e.target.checked)}
            />
            <span className={styles.toggleSlider}></span>
          </label>
        );
      
      case 'select':
        return (
          <select
            className={styles.select}
            value={settings[item.id] || item.options?.[0]}
            onChange={(e) => handleSettingChange(item.id, e.target.value)}
          >
            {item.options?.map(opt => (
              <option key={opt} value={opt}>{opt.toUpperCase()}</option>
            ))}
          </select>
        );
      
      case 'color':
        return (
          <input
            type="color"
            className={styles.colorPicker}
            value={settings[item.id] || '#6366f1'}
            onChange={(e) => handleSettingChange(item.id, e.target.value)}
          />
        );
      
      case 'slider':
        return (
          <div className={styles.sliderContainer}>
            <input
              type="range"
              className={styles.slider}
              min="80"
              max="120"
              value={settings[item.id] || 100}
              onChange={(e) => handleSettingChange(item.id, Number(e.target.value))}
            />
            <span className={styles.sliderValue}>{settings[item.id] || 100}%</span>
          </div>
        );
    }
  };
  
  return (
    <>
      <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
        <div className={styles.header}>
          <h3 className={styles.title}>ØªÙ†Ø¸ÛŒÙ…Ø§Øª</h3>
          <button 
            className={styles.collapseBtn}
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Ø¨Ø§Ø² Ú©Ø±Ø¯Ù†' : 'Ø¨Ø³ØªÙ†'}
          >
            {isCollapsed ? 'â–¶' : 'â—€'}
          </button>
        </div>
        
        {!isCollapsed && (
          <div className={styles.content}>
            {categories.map(category => (
              <div key={category.id} className={styles.category}>
                <button
                  className={styles.categoryHeader}
                  onClick={() => toggleCategory(category.id)}
                >
                  <span className={styles.categoryIcon}>{category.icon}</span>
                  <span className={styles.categoryTitle}>{category.title}</span>
                  <span className={styles.arrow}>
                    {openCategories.includes(category.id) ? 'â–¼' : 'â–¶'}
                  </span>
                </button>
                
                {openCategories.includes(category.id) && (
                  <div className={styles.items}>
                    {category.items.map(item => (
                      <div key={item.id} className={styles.item}>
                        <span className={styles.itemTitle}>{item.title}</span>
                        {renderSetting(item)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </aside>
      
      {isCollapsed && (
        <button 
          className={styles.expandTab}
          onClick={() => setIsCollapsed(false)}
          title="Ø¨Ø§Ø² Ú©Ø±Ø¯Ù† ØªÙ†Ø¸ÛŒÙ…Ø§Øª"
        >
          â–¶
        </button>
      )}
    </>
  );
}

// Location: src/shared/components/layout/RightSidebar/RightSidebar.tsx