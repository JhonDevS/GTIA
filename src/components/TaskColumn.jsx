import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import TaskCard from './TaskCard';

/**
 * Componente TaskColumn
 * 
 * Representa una columna en el tablero Kanban que contiene tareas de un estado específico.
 * Utiliza drag & drop para permitir mover tareas entre columnas.
 * 
 * :param column: Objeto con la información de la columna (id, title, color)
 * :param tasks: Array de tareas que pertenecen a esta columna
 * :param onDeleteTask: Función callback para eliminar una tarea
 */
const TaskColumn = ({ column, tasks, onDeleteTask }) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`${column.color} rounded-lg p-4 min-h-[500px]`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-lg text-gray-800">{column.title}</h2>
        <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
          {tasks.length}
        </span>
      </div>

      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8 text-sm">
              No hay tareas aquí
            </p>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export default TaskColumn;

