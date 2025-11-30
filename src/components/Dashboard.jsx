import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import TaskColumn from './TaskColumn';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

/**
 * Componente Dashboard
 * 
 * Panel principal que muestra las tareas organizadas por estado en columnas tipo Kanban.
 * Permite drag & drop entre columnas para cambiar el estado de las tareas.
 * 
 * :param onLogout: Función callback para cerrar sesión
 */
const Dashboard = ({ onLogout }) => {
  // Tareas de ejemplo para demostración
  const initialTasks = [
    {
      id: '1',
      name: 'Revisar correos importantes',
      description: 'Responder correos pendientes y organizar la bandeja de entrada',
      priority: 'importante',
      status: 'sin-comenzar',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Reunión con el equipo',
      description: 'Discutir avances del proyecto y planificar próximas tareas',
      priority: 'muy-prioritaria',
      status: 'en-proceso',
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Actualizar documentación',
      description: 'Revisar y actualizar la documentación técnica del proyecto',
      priority: 'normal',
      status: 'bloqueada',
      createdAt: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Ejercicio matutino',
      description: 'Realizar 30 minutos de ejercicio cardiovascular',
      priority: 'no-tan-importante',
      status: 'finalizada',
      createdAt: new Date().toISOString(),
    },
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);

  const columns = [
    { id: 'sin-comenzar', title: 'Sin Comenzar', color: 'bg-gray-100' },
    { id: 'en-proceso', title: 'En Proceso', color: 'bg-blue-100' },
    { id: 'bloqueada', title: 'Bloqueada', color: 'bg-red-100' },
    { id: 'finalizada', title: 'Finalizada', color: 'bg-green-100' },
  ];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      return;
    }

    const activeTask = tasks.find((task) => task.id === active.id);
    const overColumn = over.id;

    if (activeTask && columns.find((col) => col.id === overColumn)) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === active.id ? { ...task, status: overColumn } : task
        )
      );
    }

    setActiveId(null);
  };

  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      status: 'sin-comenzar',
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setIsFormOpen(false);
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  const activeTask = tasks.find((task) => task.id === activeId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Clasificador de Tareas por Estado Emocional
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Organiza tus tareas según tu estado de ánimo
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold"
              >
                + Nueva Tarea
              </button>
              <button
                onClick={onLogout}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition duration-200 font-semibold"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Kanban Board */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {columns.map((column) => (
              <TaskColumn
                key={column.id}
                column={column}
                tasks={getTasksByStatus(column.id)}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? (
              <TaskCard task={activeTask} isDragging />
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {/* Task Form Modal */}
      {isFormOpen && (
        <TaskForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleAddTask}
        />
      )}
    </div>
  );
};

export default Dashboard;

