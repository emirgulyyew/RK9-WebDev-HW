import React from 'react';
import { Button } from 'antd';
import { ProjectOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <div className={styles.logoSection}>
        <ProjectOutlined style={{ fontSize: '20px' }} />
        <h2 className={styles.title}>Доска задач</h2>
      </div>
      <div className={styles.navButtons}>
        <Button type="primary" onClick={() => navigate('/')}>
          Все задачи
        </Button>
        <Button type="default" ghost onClick={() => navigate('/create')}>
          Создать задачу
        </Button>
      </div>
    </header>
  );
};
