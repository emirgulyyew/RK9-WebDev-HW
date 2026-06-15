import React from 'react';
import { Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../../context/TaskContext';
import styles from './Board.module.css';

export const Board: React.FC = () => {
  const { tasks } = useTasks();
  const navigate = useNavigate();

  // Делим задачи на 3 кучки по их статусу
  const todoTasks = tasks.filter((t) => t.status === 0);
  const inProgressTasks = tasks.filter((t) => t.status === 1);
  const doneTasks = tasks.filter((t) => t.status === 2);

  return (
    <div className={styles.boardContainer}>
      <div className={styles.columnsWrapper}>
        
        {/* 1. К выполнению */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>К выполнению ({todoTasks.length})</div>
          <div className={styles.taskList}>
            {todoTasks.map((task) => (
              <Card
                key={task.id}
                className={styles.taskCard}
                onClick={() => navigate(`/task/${task.id}`)}
              >
                <span className={styles.taskNumber}>#{task.id}</span>
                <div>{task.title}</div>
              </Card>
            ))}
          </div>
        </div>

        {/* 2. В работе */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>В работе ({inProgressTasks.length})</div>
          <div className={styles.taskList}>
            {inProgressTasks.map((task) => (
              <Card
                key={task.id}
                className={styles.taskCard}
                onClick={() => navigate(`/task/${task.id}`)}
              >
                <span className={styles.taskNumber}>#{task.id}</span>
                <div>{task.title}</div>
              </Card>
            ))}
          </div>
        </div>

        {/* 3. Выполнено */}
        <div className={styles.column}>
          <div className={styles.columnTitle}>Выполнено ({doneTasks.length})</div>
          <div className={styles.taskList}>
            {doneTasks.map((task) => (
              <Card
                key={task.id}
                className={styles.taskCard}
                onClick={() => navigate(`/task/${task.id}`)}
              >
                <span className={styles.taskNumber}>#{task.id}</span>
                <div>{task.title}</div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
