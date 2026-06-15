import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../../context/TaskContext';
import styles from './CreateTask.module.css';

export const CreateTask: React.FC = () => {
  const { addTask } = useTasks();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = (values: { title: string; description: string }) => {
    addTask(values.title, values.description || '');
    message.success('Задача успешно создана!');
    navigate('/'); // Возвращаемся на главную доску
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Создание новой задачи</h2>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Название задачи"
          name="title"
          rules={[{ required: true, message: 'Пожалуйста, введите название задачи!' }]}
        >
          <Input placeholder="Введите название" />
        </Form.Item>

        <Form.Item label="Описание задачи" name="description">
          <Input.TextArea rows={4} placeholder="Введите описание (необязательно)" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Создать задачу
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
