import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

/**
 * Componente TaskCard
 * 
 * Representa una tarjeta individual de tarea con toda su información.
 * Soporta drag & drop para mover entre columnas.
 * 
 * :param task: Objeto con los datos de la tarea
 * :param onDelete: Función callback para eliminar la tarea
 * :param isDragging: Booleano que indica si la tarjeta está siendo arrastrada
 */
const TaskCard = ({ task, onDelete, isDragging = false }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  };

  const priorityColors = {
    'no-tan-importante': 'bg-gray-200 text-gray-800',
    'normal': 'bg-blue-200 text-blue-800',
    'importante': 'bg-yellow-200 text-yellow-800',
    'muy-prioritaria': 'bg-red-200 text-red-800',
  };

  const priorityLabels = {
    'no-tan-importante': 'No tan importante',
    'normal': 'Normal',
    'importante': 'Importante',
    'muy-prioritaria': 'Muy Prioritaria',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-white rounded-lg shadow-md p-4 cursor-move hover:shadow-lg transition-shadow ${
        isDragging ? 'rotate-3 scale-105' : ''
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900 flex-1 pr-2">
          {task.name}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete && onDelete(task.id);
          }}
          className="text-red-500 hover:text-red-700 transition-colors"
          aria-label="Eliminar tarea"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
        {task.description}
      </p>

      <div className="flex justify-between items-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            priorityColors[task.priority]
          }`}
        >
          {priorityLabels[task.priority]}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;

