import { createContext, useContext, useState, useMemo } from 'react';

const ProjectsContext = createContext();

// Mock data
const initialProjects = [
  {
    id: '1',
    name: 'Разработка мобильного приложения',
    company: 'ООО "ТехноСофт"',
    manager: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedStartDate: '2024-01-15',
    plannedEndDate: '2024-06-30',
    actualStartDate: '2024-01-16',
    actualEndDate: null,
    deadline: '2024-06-30',
    status: 'В работе',
    category: { id: '1', name: 'Разработка ПО' },
    description: 'Разработка мобильного приложения для управления проектами с поддержкой iOS и Android платформ. Приложение должно включать функционал управления задачами, отслеживания времени, интеграции с корпоративными системами.',
    closureComment: null,
    totalEffort: 1280,
    plannedEffort: 1280,
    actualEffort: 705,
    usefulEffort: 650,
    relatedWishes: [
      { id: '1', title: 'Мобильное приложение для управления проектами' },
      { id: '2', title: 'Интеграция с системой учета времени' }
    ]
  },
  {
    id: '2',
    name: 'Внедрение CRM системы',
    company: 'АО "Бизнес Решения"',
    manager: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    plannedStartDate: '2024-02-01',
    plannedEndDate: '2024-08-15',
    actualStartDate: '2024-02-05',
    actualEndDate: null,
    deadline: '2024-08-15',
    status: 'Планирование',
    category: { id: '2', name: 'Внедрение систем' },
    description: 'Внедрение CRM системы для автоматизации работы с клиентами, управления продажами и аналитики.',
    closureComment: null,
    totalEffort: 960,
    plannedEffort: 960,
    actualEffort: 60,
    usefulEffort: 60,
    relatedWishes: [
      { id: '3', title: 'Автоматизация работы с клиентами' }
    ]
  },
  {
    id: '3',
    name: 'Миграция на новую платформу',
    company: 'ООО "ТехноСофт"',
    manager: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedStartDate: '2024-03-01',
    plannedEndDate: '2024-09-30',
    actualStartDate: '2024-03-05',
    actualEndDate: '2024-09-25',
    deadline: '2024-09-30',
    status: 'Завершен',
    category: { id: '3', name: 'Миграция' },
    description: 'Миграция корпоративной системы на новую платформу с сохранением всех данных и функциональности.',
    closureComment: 'Миграция успешно завершена. Все системы работают стабильно. Пользователи обучены работе с новой платформой.',
    totalEffort: 1200,
    plannedEffort: 1200,
    actualEffort: 1180,
    usefulEffort: 1150,
    relatedWishes: [
      { id: '4', title: 'Обновление инфраструктуры' }
    ]
  }
];

const initialStages = [
  // Проект 1: Разработка мобильного приложения
  {
    id: '1',
    projectId: '1',
    name: 'Анализ требований',
    status: 'Завершен',
    responsible: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    plannedEffort: 120,
    actualEffort: 115,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    totalEffort: 120,
    usefulEffort: 110
  },
  {
    id: '2',
    projectId: '1',
    name: 'Проектирование архитектуры',
    status: 'В работе',
    responsible: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    plannedEffort: 160,
    actualEffort: 140,
    startDate: '2024-02-16',
    endDate: '2024-04-15',
    totalEffort: 160,
    usefulEffort: 135
  },
  {
    id: '3',
    projectId: '1',
    name: 'Разработка',
    status: 'В работе',
    responsible: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    plannedEffort: 800,
    actualEffort: 450,
    startDate: '2024-03-01',
    endDate: '2024-06-15',
    totalEffort: 800,
    usefulEffort: 405
  },
  {
    id: '4',
    projectId: '1',
    name: 'Тестирование',
    status: 'Ожидание',
    responsible: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    plannedEffort: 200,
    actualEffort: 0,
    startDate: '2024-06-16',
    endDate: '2024-06-30',
    totalEffort: 200,
    usefulEffort: 0
  },
  // Проект 2: Внедрение CRM системы
  {
    id: '5',
    projectId: '2',
    name: 'Анализ бизнес-процессов',
    status: 'В работе',
    responsible: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    plannedEffort: 100,
    actualEffort: 60,
    startDate: '2024-02-01',
    endDate: '2024-03-15',
    totalEffort: 100,
    usefulEffort: 60
  },
  {
    id: '6',
    projectId: '2',
    name: 'Выбор и настройка CRM',
    status: 'Ожидание',
    responsible: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    plannedEffort: 200,
    actualEffort: 0,
    startDate: '2024-03-16',
    endDate: '2024-05-15',
    totalEffort: 200,
    usefulEffort: 0
  },
  {
    id: '7',
    projectId: '2',
    name: 'Миграция данных',
    status: 'Ожидание',
    responsible: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedEffort: 240,
    actualEffort: 0,
    startDate: '2024-05-16',
    endDate: '2024-07-15',
    totalEffort: 240,
    usefulEffort: 0
  },
  {
    id: '8',
    projectId: '2',
    name: 'Обучение пользователей',
    status: 'Ожидание',
    responsible: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    plannedEffort: 120,
    actualEffort: 0,
    startDate: '2024-07-16',
    endDate: '2024-08-15',
    totalEffort: 120,
    usefulEffort: 0
  },
  {
    id: '9',
    projectId: '2',
    name: 'Запуск и поддержка',
    status: 'Ожидание',
    responsible: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    plannedEffort: 300,
    actualEffort: 0,
    startDate: '2024-08-16',
    endDate: '2024-08-15',
    totalEffort: 300,
    usefulEffort: 0
  },
  // Проект 3: Миграция на новую платформу
  {
    id: '10',
    projectId: '3',
    name: 'Планирование миграции',
    status: 'Завершен',
    responsible: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedEffort: 150,
    actualEffort: 145,
    startDate: '2024-03-01',
    endDate: '2024-04-15',
    totalEffort: 150,
    usefulEffort: 140
  },
  {
    id: '11',
    projectId: '3',
    name: 'Подготовка инфраструктуры',
    status: 'Завершен',
    responsible: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedEffort: 200,
    actualEffort: 195,
    startDate: '2024-04-16',
    endDate: '2024-05-30',
    totalEffort: 200,
    usefulEffort: 190
  },
  {
    id: '12',
    projectId: '3',
    name: 'Миграция данных',
    status: 'Завершен',
    responsible: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    plannedEffort: 300,
    actualEffort: 295,
    startDate: '2024-06-01',
    endDate: '2024-07-15',
    totalEffort: 300,
    usefulEffort: 290
  },
  {
    id: '13',
    projectId: '3',
    name: 'Тестирование новой платформы',
    status: 'Завершен',
    responsible: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    plannedEffort: 250,
    actualEffort: 245,
    startDate: '2024-07-16',
    endDate: '2024-08-30',
    totalEffort: 250,
    usefulEffort: 240
  },
  {
    id: '14',
    projectId: '3',
    name: 'Обучение и запуск',
    status: 'Завершен',
    responsible: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    plannedEffort: 300,
    actualEffort: 300,
    startDate: '2024-09-01',
    endDate: '2024-09-25',
    totalEffort: 300,
    usefulEffort: 290
  }
];

const initialTasks = [
  // Этап 1: Анализ требований (Проект 1)
  {
    id: '1',
    stageId: '1',
    title: 'Собрать требования от заказчика',
    identifier: 'PROJ-1-STAGE-1-TASK-1',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Провести встречи с заказчиком для сбора и уточнения требований к мобильному приложению.',
    plannedEffort: 24,
    actualEffort: 22,
    startDate: '2024-01-15',
    endDate: '2024-01-25',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '2',
    stageId: '1',
    title: 'Анализ конкурентов',
    identifier: 'PROJ-1-STAGE-1-TASK-2',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Средний',
    description: 'Провести анализ существующих решений на рынке и определить конкурентные преимущества.',
    plannedEffort: 16,
    actualEffort: 16,
    startDate: '2024-01-26',
    endDate: '2024-02-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '3',
    stageId: '1',
    title: 'Составить техническое задание',
    identifier: 'PROJ-1-STAGE-1-TASK-3',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Подготовить детальное техническое задание на основе собранных требований.',
    plannedEffort: 40,
    actualEffort: 38,
    startDate: '2024-02-06',
    endDate: '2024-02-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 2: Проектирование архитектуры (Проект 1)
  {
    id: '4',
    stageId: '2',
    title: 'Создать диаграмму компонентов',
    identifier: 'PROJ-1-STAGE-2-TASK-1',
    status: 'В работе',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Разработать детальную диаграмму компонентов системы с указанием взаимодействий между ними.',
    plannedEffort: 16,
    actualEffort: 12,
    startDate: '2024-02-20',
    endDate: '2024-03-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '5',
    stageId: '2',
    title: 'Определить технологии стека',
    identifier: 'PROJ-1-STAGE-2-TASK-2',
    status: 'Проверка',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Выбрать и обосновать выбор технологического стека для проекта.',
    plannedEffort: 8,
    actualEffort: 8,
    startDate: '2024-02-16',
    endDate: '2024-02-25',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '6',
    stageId: '2',
    title: 'Спроектировать базу данных',
    identifier: 'PROJ-1-STAGE-2-TASK-3',
    status: 'В работе',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Разработать схему базы данных с учетом требований к производительности и масштабируемости.',
    plannedEffort: 24,
    actualEffort: 20,
    startDate: '2024-02-26',
    endDate: '2024-03-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '7',
    stageId: '2',
    title: 'Спроектировать API',
    identifier: 'PROJ-1-STAGE-2-TASK-4',
    status: 'Ожидание выполнения',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Разработать спецификацию REST API для взаимодействия мобильного приложения с сервером.',
    plannedEffort: 32,
    actualEffort: 0,
    startDate: '2024-03-16',
    endDate: '2024-04-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '8',
    stageId: '2',
    title: 'Спроектировать UI/UX',
    identifier: 'PROJ-1-STAGE-2-TASK-5',
    status: 'В работе',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Средний',
    description: 'Создать макеты интерфейса и пользовательские сценарии для основных функций приложения.',
    plannedEffort: 40,
    actualEffort: 30,
    startDate: '2024-03-01',
    endDate: '2024-04-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 3: Разработка (Проект 1)
  {
    id: '9',
    stageId: '3',
    title: 'Реализовать API авторизации',
    identifier: 'PROJ-1-STAGE-3-TASK-1',
    status: 'В работе',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Высокий',
    description: 'Разработать REST API для аутентификации и авторизации пользователей.',
    plannedEffort: 40,
    actualEffort: 25,
    startDate: '2024-03-01',
    endDate: '2024-03-20',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '10',
    stageId: '3',
    title: 'Создать UI компоненты',
    identifier: 'PROJ-1-STAGE-3-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Средний',
    description: 'Разработать базовые UI компоненты для приложения.',
    plannedEffort: 60,
    actualEffort: 0,
    startDate: '2024-03-21',
    endDate: '2024-04-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '11',
    stageId: '3',
    title: 'Интеграция с внешним API',
    identifier: 'PROJ-1-STAGE-3-TASK-3',
    status: 'Выполнено',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Средний',
    description: 'Реализовать интеграцию с внешним платежным API.',
    plannedEffort: 32,
    actualEffort: 30,
    startDate: '2024-03-10',
    endDate: '2024-03-25',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '12',
    stageId: '3',
    title: 'Реализовать модуль управления задачами',
    identifier: 'PROJ-1-STAGE-3-TASK-4',
    status: 'В работе',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Высокий',
    description: 'Разработать функционал создания, редактирования и управления задачами в приложении.',
    plannedEffort: 80,
    actualEffort: 45,
    startDate: '2024-03-15',
    endDate: '2024-04-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '13',
    stageId: '3',
    title: 'Реализовать модуль учета времени',
    identifier: 'PROJ-1-STAGE-3-TASK-5',
    status: 'В работе',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Высокий',
    description: 'Создать функционал отслеживания времени работы над задачами.',
    plannedEffort: 60,
    actualEffort: 35,
    startDate: '2024-04-01',
    endDate: '2024-05-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '14',
    stageId: '3',
    title: 'Настроить push-уведомления',
    identifier: 'PROJ-1-STAGE-3-TASK-6',
    status: 'Ожидание выполнения',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Средний',
    description: 'Интегрировать систему push-уведомлений для iOS и Android.',
    plannedEffort: 40,
    actualEffort: 0,
    startDate: '2024-05-16',
    endDate: '2024-06-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '15',
    stageId: '3',
    title: 'Реализовать офлайн-режим',
    identifier: 'PROJ-1-STAGE-3-TASK-7',
    status: 'Ожидание выполнения',
    assignee: { id: '4', name: 'Козлова Елена Викторовна', avatar: null },
    priority: 'Средний',
    description: 'Добавить возможность работы с приложением без подключения к интернету.',
    plannedEffort: 100,
    actualEffort: 0,
    startDate: '2024-05-20',
    endDate: '2024-06-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 4: Тестирование (Проект 1)
  {
    id: '16',
    stageId: '4',
    title: 'Написать unit-тесты',
    identifier: 'PROJ-1-STAGE-4-TASK-1',
    status: 'Ожидание выполнения',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Высокий',
    description: 'Создать набор unit-тестов для критичных модулей приложения.',
    plannedEffort: 60,
    actualEffort: 0,
    startDate: '2024-06-16',
    endDate: '2024-06-25',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '17',
    stageId: '4',
    title: 'Провести интеграционное тестирование',
    identifier: 'PROJ-1-STAGE-4-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Высокий',
    description: 'Протестировать взаимодействие между компонентами системы.',
    plannedEffort: 80,
    actualEffort: 0,
    startDate: '2024-06-20',
    endDate: '2024-06-28',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '18',
    stageId: '4',
    title: 'Провести пользовательское тестирование',
    identifier: 'PROJ-1-STAGE-4-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Средний',
    description: 'Организовать тестирование приложения реальными пользователями.',
    plannedEffort: 60,
    actualEffort: 0,
    startDate: '2024-06-25',
    endDate: '2024-06-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 5: Анализ бизнес-процессов (Проект 2)
  {
    id: '19',
    stageId: '5',
    title: 'Провести интервью с пользователями',
    identifier: 'PROJ-2-STAGE-5-TASK-1',
    status: 'В работе',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Опросить ключевых пользователей для понимания текущих бизнес-процессов.',
    plannedEffort: 32,
    actualEffort: 20,
    startDate: '2024-02-01',
    endDate: '2024-02-20',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '20',
    stageId: '5',
    title: 'Составить карту процессов',
    identifier: 'PROJ-2-STAGE-5-TASK-2',
    status: 'В работе',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Документировать текущие бизнес-процессы работы с клиентами.',
    plannedEffort: 40,
    actualEffort: 28,
    startDate: '2024-02-21',
    endDate: '2024-03-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '21',
    stageId: '5',
    title: 'Определить требования к CRM',
    identifier: 'PROJ-2-STAGE-5-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Сформулировать требования к функциональности CRM системы на основе анализа процессов.',
    plannedEffort: 28,
    actualEffort: 12,
    startDate: '2024-03-11',
    endDate: '2024-03-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 6: Выбор и настройка CRM (Проект 2)
  {
    id: '22',
    stageId: '6',
    title: 'Сравнить доступные CRM системы',
    identifier: 'PROJ-2-STAGE-6-TASK-1',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Провести сравнительный анализ CRM систем на соответствие требованиям.',
    plannedEffort: 40,
    actualEffort: 0,
    startDate: '2024-03-16',
    endDate: '2024-04-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '23',
    stageId: '6',
    title: 'Выбрать CRM систему',
    identifier: 'PROJ-2-STAGE-6-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Принять решение о выборе CRM системы и согласовать с руководством.',
    plannedEffort: 16,
    actualEffort: 0,
    startDate: '2024-04-06',
    endDate: '2024-04-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '24',
    stageId: '6',
    title: 'Настроить базовую конфигурацию',
    identifier: 'PROJ-2-STAGE-6-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Настроить основные параметры CRM системы согласно требованиям.',
    plannedEffort: 80,
    actualEffort: 0,
    startDate: '2024-04-11',
    endDate: '2024-05-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '25',
    stageId: '6',
    title: 'Настроить пользовательские роли',
    identifier: 'PROJ-2-STAGE-6-TASK-4',
    status: 'Ожидание выполнения',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Средний',
    description: 'Создать роли пользователей и настроить права доступа.',
    plannedEffort: 32,
    actualEffort: 0,
    startDate: '2024-05-06',
    endDate: '2024-05-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 7: Миграция данных (Проект 2)
  {
    id: '26',
    stageId: '7',
    title: 'Подготовить план миграции',
    identifier: 'PROJ-2-STAGE-7-TASK-1',
    status: 'Ожидание выполнения',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Разработать детальный план миграции данных из старой системы.',
    plannedEffort: 40,
    actualEffort: 0,
    startDate: '2024-05-16',
    endDate: '2024-05-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '27',
    stageId: '7',
    title: 'Экспортировать данные из старой системы',
    identifier: 'PROJ-2-STAGE-7-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Выгрузить все необходимые данные из текущей системы учета.',
    plannedEffort: 60,
    actualEffort: 0,
    startDate: '2024-06-01',
    endDate: '2024-06-20',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '28',
    stageId: '7',
    title: 'Преобразовать и загрузить данные',
    identifier: 'PROJ-2-STAGE-7-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Преобразовать данные в формат новой CRM и выполнить загрузку.',
    plannedEffort: 80,
    actualEffort: 0,
    startDate: '2024-06-21',
    endDate: '2024-07-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '29',
    stageId: '7',
    title: 'Проверить корректность миграции',
    identifier: 'PROJ-2-STAGE-7-TASK-4',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Провести проверку целостности и корректности перенесенных данных.',
    plannedEffort: 60,
    actualEffort: 0,
    startDate: '2024-07-11',
    endDate: '2024-07-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 8: Обучение пользователей (Проект 2)
  {
    id: '30',
    stageId: '8',
    title: 'Подготовить материалы для обучения',
    identifier: 'PROJ-2-STAGE-8-TASK-1',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Создать инструкции, презентации и видео-уроки для пользователей.',
    plannedEffort: 40,
    actualEffort: 0,
    startDate: '2024-07-16',
    endDate: '2024-07-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '31',
    stageId: '8',
    title: 'Провести обучение администраторов',
    identifier: 'PROJ-2-STAGE-8-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Обучить администраторов работе с системой и настройке.',
    plannedEffort: 32,
    actualEffort: 0,
    startDate: '2024-08-01',
    endDate: '2024-08-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '32',
    stageId: '8',
    title: 'Провести обучение пользователей',
    identifier: 'PROJ-2-STAGE-8-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Организовать обучение всех пользователей работе с CRM системой.',
    plannedEffort: 48,
    actualEffort: 0,
    startDate: '2024-08-06',
    endDate: '2024-08-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 9: Запуск и поддержка (Проект 2)
  {
    id: '33',
    stageId: '9',
    title: 'Выполнить пилотный запуск',
    identifier: 'PROJ-2-STAGE-9-TASK-1',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Запустить систему для ограниченной группы пользователей для тестирования.',
    plannedEffort: 80,
    actualEffort: 0,
    startDate: '2024-08-16',
    endDate: '2024-08-25',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '34',
    stageId: '9',
    title: 'Полный запуск системы',
    identifier: 'PROJ-2-STAGE-9-TASK-2',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Высокий',
    description: 'Осуществить полный запуск CRM системы для всех пользователей.',
    plannedEffort: 100,
    actualEffort: 0,
    startDate: '2024-08-26',
    endDate: '2024-09-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '35',
    stageId: '9',
    title: 'Организовать техподдержку',
    identifier: 'PROJ-2-STAGE-9-TASK-3',
    status: 'Ожидание выполнения',
    assignee: { id: '2', name: 'Петрова Мария Сергеевна', avatar: null },
    priority: 'Средний',
    description: 'Настроить процесс технической поддержки пользователей.',
    plannedEffort: 120,
    actualEffort: 0,
    startDate: '2024-09-06',
    endDate: '2024-09-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 10: Планирование миграции (Проект 3)
  {
    id: '36',
    stageId: '10',
    title: 'Оценить объем работ',
    identifier: 'PROJ-3-STAGE-10-TASK-1',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Провести оценку объема работ по миграции на новую платформу.',
    plannedEffort: 40,
    actualEffort: 38,
    startDate: '2024-03-01',
    endDate: '2024-03-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '37',
    stageId: '10',
    title: 'Составить план миграции',
    identifier: 'PROJ-3-STAGE-10-TASK-2',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Разработать детальный план миграции с указанием этапов и сроков.',
    plannedEffort: 60,
    actualEffort: 58,
    startDate: '2024-03-16',
    endDate: '2024-04-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '38',
    stageId: '10',
    title: 'Определить риски и меры по их снижению',
    identifier: 'PROJ-3-STAGE-10-TASK-3',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Средний',
    description: 'Выявить потенциальные риски миграции и разработать план их минимизации.',
    plannedEffort: 50,
    actualEffort: 49,
    startDate: '2024-04-06',
    endDate: '2024-04-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 11: Подготовка инфраструктуры (Проект 3)
  {
    id: '39',
    stageId: '11',
    title: 'Заказать и настроить серверы',
    identifier: 'PROJ-3-STAGE-11-TASK-1',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Приобрести и настроить серверное оборудование для новой платформы.',
    plannedEffort: 80,
    actualEffort: 78,
    startDate: '2024-04-16',
    endDate: '2024-05-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '40',
    stageId: '11',
    title: 'Установить и настроить ПО',
    identifier: 'PROJ-3-STAGE-11-TASK-2',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Установить необходимое программное обеспечение на новой инфраструктуре.',
    plannedEffort: 60,
    actualEffort: 58,
    startDate: '2024-05-06',
    endDate: '2024-05-20',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '41',
    stageId: '11',
    title: 'Настроить сетевую инфраструктуру',
    identifier: 'PROJ-3-STAGE-11-TASK-3',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Настроить сетевое подключение и безопасность для новой платформы.',
    plannedEffort: 60,
    actualEffort: 59,
    startDate: '2024-05-21',
    endDate: '2024-05-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 12: Миграция данных (Проект 3)
  {
    id: '42',
    stageId: '12',
    title: 'Создать резервные копии',
    identifier: 'PROJ-3-STAGE-12-TASK-1',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Создать полные резервные копии всех данных перед миграцией.',
    plannedEffort: 40,
    actualEffort: 38,
    startDate: '2024-06-01',
    endDate: '2024-06-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '43',
    stageId: '12',
    title: 'Экспортировать данные',
    identifier: 'PROJ-3-STAGE-12-TASK-2',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Выгрузить все данные из старой системы в промежуточный формат.',
    plannedEffort: 80,
    actualEffort: 78,
    startDate: '2024-06-11',
    endDate: '2024-06-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '44',
    stageId: '12',
    title: 'Преобразовать данные',
    identifier: 'PROJ-3-STAGE-12-TASK-3',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Преобразовать данные в формат, совместимый с новой платформой.',
    plannedEffort: 100,
    actualEffort: 98,
    startDate: '2024-07-01',
    endDate: '2024-07-10',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '45',
    stageId: '12',
    title: 'Импортировать данные',
    identifier: 'PROJ-3-STAGE-12-TASK-4',
    status: 'Выполнено',
    assignee: { id: '3', name: 'Сидоров Алексей Петрович', avatar: null },
    priority: 'Высокий',
    description: 'Загрузить преобразованные данные в новую систему.',
    plannedEffort: 80,
    actualEffort: 81,
    startDate: '2024-07-11',
    endDate: '2024-07-15',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 13: Тестирование новой платформы (Проект 3)
  {
    id: '46',
    stageId: '13',
    title: 'Провести функциональное тестирование',
    identifier: 'PROJ-3-STAGE-13-TASK-1',
    status: 'Выполнено',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Высокий',
    description: 'Протестировать все функции системы на новой платформе.',
    plannedEffort: 100,
    actualEffort: 98,
    startDate: '2024-07-16',
    endDate: '2024-08-05',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '47',
    stageId: '13',
    title: 'Провести нагрузочное тестирование',
    identifier: 'PROJ-3-STAGE-13-TASK-2',
    status: 'Выполнено',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Высокий',
    description: 'Проверить производительность системы под нагрузкой.',
    plannedEffort: 80,
    actualEffort: 78,
    startDate: '2024-08-06',
    endDate: '2024-08-20',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '48',
    stageId: '13',
    title: 'Проверить целостность данных',
    identifier: 'PROJ-3-STAGE-13-TASK-3',
    status: 'Выполнено',
    assignee: { id: '5', name: 'Морозов Дмитрий Александрович', avatar: null },
    priority: 'Высокий',
    description: 'Убедиться, что все данные корректно перенесены и доступны.',
    plannedEffort: 70,
    actualEffort: 69,
    startDate: '2024-08-21',
    endDate: '2024-08-30',
    subtasks: [],
    comments: [],
    attachments: []
  },
  // Этап 14: Обучение и запуск (Проект 3)
  {
    id: '49',
    stageId: '14',
    title: 'Подготовить обучающие материалы',
    identifier: 'PROJ-3-STAGE-14-TASK-1',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Создать инструкции и материалы для обучения пользователей новой платформе.',
    plannedEffort: 60,
    actualEffort: 58,
    startDate: '2024-09-01',
    endDate: '2024-09-08',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '50',
    stageId: '14',
    title: 'Провести обучение пользователей',
    identifier: 'PROJ-3-STAGE-14-TASK-2',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Организовать обучение всех пользователей работе с новой платформой.',
    plannedEffort: 120,
    actualEffort: 120,
    startDate: '2024-09-09',
    endDate: '2024-09-18',
    subtasks: [],
    comments: [],
    attachments: []
  },
  {
    id: '51',
    stageId: '14',
    title: 'Выполнить финальный запуск',
    identifier: 'PROJ-3-STAGE-14-TASK-3',
    status: 'Выполнено',
    assignee: { id: '1', name: 'Иванов Иван Иванович', avatar: null },
    priority: 'Высокий',
    description: 'Осуществить окончательный переход на новую платформу и отключить старую систему.',
    plannedEffort: 120,
    actualEffort: 122,
    startDate: '2024-09-19',
    endDate: '2024-09-25',
    subtasks: [],
    comments: [],
    attachments: []
  }
];

export const ProjectsProvider = ({ children }) => {
  const [projects, setProjects] = useState(initialProjects);
  const [stages, setStages] = useState(initialStages);
  const [tasks, setTasks] = useState(initialTasks);

  const getProjectById = (id) => {
    return projects.find(p => p.id === id);
  };

  const getStagesByProjectId = (projectId) => {
    return stages.filter(s => s.projectId === projectId);
  };

  const getStageById = (id) => {
    return stages.find(s => s.id === id);
  };

  const getTasksByStageId = (stageId) => {
    return tasks.filter(t => t.stageId === stageId);
  };

  const getTaskById = (id) => {
    return tasks.find(t => t.id === id);
  };

  const updateTask = (taskId, updates) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  };

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: String(projects.length + 1)
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const addStage = (stage) => {
    const newStage = {
      ...stage,
      id: String(stages.length + 1)
    };
    setStages(prev => [...prev, newStage]);
    return newStage;
  };

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: String(tasks.length + 1)
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  };

  const value = useMemo(() => ({
    projects,
    stages,
    tasks,
    getProjectById,
    getStagesByProjectId,
    getStageById,
    getTasksByStageId,
    getTaskById,
    updateTask,
    addProject,
    addStage,
    addTask
  }), [projects, stages, tasks]);

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error('useProjects must be used within ProjectsProvider');
  }
  return context;
};

