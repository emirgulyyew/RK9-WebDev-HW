import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Tag, message, Popconfirm } from 'antd';
import { useTasks } from '../../context/TaskContext';
import styles from './TaskDetail.module.css';

export const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTaskStatus, deleteTask } = useTasks();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return (
      <div className={styles.container}>
        <h2>Задача не найдена</h2>
        <Button type="primary" onClick={() => navigate('/')}>Вернуться на доску</Button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    message.success('Задача успешно удалена!');
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <div className={styles.titleSection}>
        <span className={styles.taskId}>Задача #{task.id}</span>
        <h2>{task.title}</h2>
        <div style={{ marginTop: 8 }}>
          <span style={{ marginRight: 8, color: '#8c8c8c' }}>Статус:</span>
          {task.status === 0 && <Tag color="blue">К выполнению</Tag>}
          {task.status === 1 && <Tag color="orange">В работе</Tag>}
          {task.status === 2 && <Tag color="green">Выполнено</Tag>}
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: '#8c8c8c' }}>
          Создано: {task.createdAt}
        </div>
      </div>

      <div className={styles.descriptionBox}>
        <strong>Описание:</strong>
        <p style={{ marginTop: 8, margin: 0 }}>{task.description || 'Описание отсутствует'}</p>
      </div>

      <div className={styles.actions}>
        <div className={styles.statusButtons}>
          {task.status !== 0 && (
            <Button onClick={() => updateTaskStatus(task.id, 0)}>В к выполнению</Button>
          )}
          {task.status !== 1 && (
            <Button type="primary" ghost onClick={() => updateTaskStatus(task.id, 1)}>В работу</Button>
          )}
          {task.status !== 2 && (
            <Button type="primary" onClick={() => updateTaskStatus(task.id, 2)}>Выполнить</Button>
          )}
        </div>

        <Popconfirm
          title="Вы уверены, что хотите удалить эту задачу?"
          onConfirm={handleDelete}
          okText="Да"
          cancelText="Нет"
        >
          <Button type="primary" danger block>
            Удалить задачу
          </Button>
        </Popconfirm>
      </div>
    </div>
  );
};
