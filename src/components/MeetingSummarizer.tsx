import { Clock, Mic, FileText, CheckSquare, Users, Calendar } from 'lucide-react';

const MeetingSummarizer = () => {
  const meetings = [
    {
      id: 'MEET-2024-8392',
      title: 'Revisión Trimestral de Riesgo',
      date: '2024-11-15',
      duration: '1h 23m',
      participants: ['CFO', 'Risk Manager', '3 Analistas'],
      status: 'completed',
      summary: 'Se revisaron los indicadores de riesgo del Q3. Los niveles de morosidad se mantienen dentro de parámetros aceptables. Se aprobó la implementación del nuevo modelo de scoring para PYMES.',
      keyPoints: [
        'Morosidad Q3: 2.8% vs 3.1% esperado',
        'Nuevo modelo de scoring PYMES aprobado',
        'Presupuesto adicional $500K para equipo de cobranzas',
        'Revisión de políticas de garantías para créditos hipotecarios'
      ],
      actionItems: [
        { task: 'Implementar modelo scoring PYMES', owner: 'María González', deadline: '2024-12-01', status: 'pending' },
        { task: 'Contratar 2 analistas cobranzas', owner: 'HR', deadline: '2024-11-30', status: 'in_progress' },
        { task: 'Revisar políticas hipotecarias', owner: 'Risk Team', deadline: '2024-12-15', status: 'pending' }
      ],
      decisions: [
        'Aprobar presupuesto adicional de $500K',
        'Implementar nuevo modelo antes de fin de año',
        'Reunión de seguimiento el 15/12'
      ]
    },
    {
      id: 'MEET-2024-8391',
      title: 'Estrategia Digital 2025',
      date: '2024-11-14',
      duration: '2h 15m',
      participants: ['CEO', 'CTO', 'CMO', 'Product Managers'],
      status: 'completed',
      summary: 'Definición de roadmap digital para 2025. Se priorizará la renovación de la app móvil y la implementación de nuevas funcionalidades de IA. Presupuesto aprobado: $2.5M.',
      keyPoints: [
        'Rediseño completo app móvil Q1 2025',
        'Integración de asistente IA en todos los canales',
        'Nueva plataforma de inversiones self-service',
        'Presupuesto total: $2.5M'
      ],
      actionItems: [
        { task: 'Preparar RFP para app móvil', owner: 'CTO', deadline: '2024-11-30', status: 'completed' },
        { task: 'Definir features asistente IA', owner: 'Product', deadline: '2024-12-05', status: 'in_progress' },
        { task: 'Análisis de plataformas inversión', owner: 'Investment Team', deadline: '2024-12-10', status: 'pending' }
      ],
      decisions: [
        'Presupuesto $2.5M aprobado',
        'Prioridad #1: App móvil',
        'Lanzamiento Q2 2025'
      ]
    },
  ];

  const metrics = [
    { label: 'Reuniones Procesadas', value: '156', icon: Calendar, color: 'blue' },
    { label: 'Tiempo Ahorrado', value: '780h', icon: Clock, color: 'green' },
    { label: 'Action Items Generados', value: '423', icon: CheckSquare, color: 'purple' },
    { label: 'Participantes', value: '89', icon: Users, color: 'orange' },
  ];

  const getActionStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in_progress':
        return 'bg-blue-100 text-blue-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getActionStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'in_progress':
        return 'En Progreso';
      case 'pending':
        return 'Pendiente';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Clock className="text-purple-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Resúmenes Automáticos de Reuniones</h1>
        </div>
        <p className="text-gray-600">
          Transcripción automática con Whisper + resumen inteligente con IA, extrayendo puntos clave y action items
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600',
          };
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className={`inline-flex p-3 rounded-lg mb-3 ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                <Icon size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
              <p className="text-sm text-gray-600 mt-1">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Demo Upload */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Procesar Nueva Reunión</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-purple-400 transition-colors cursor-pointer bg-gray-50">
          <Mic className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-lg font-medium text-gray-700 mb-2">Sube la grabación de audio/video</p>
          <p className="text-sm text-gray-500 mb-4">Soporta: MP3, MP4, WAV, Teams, Zoom, Meet (máx. 2GB)</p>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            Seleccionar Archivo
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <p className="text-xs text-blue-900 font-medium">Microsoft Teams</p>
            <p className="text-xs text-blue-700 mt-1">Integración directa</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <p className="text-xs text-blue-900 font-medium">Zoom</p>
            <p className="text-xs text-blue-700 mt-1">Integración directa</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <p className="text-xs text-blue-900 font-medium">Google Meet</p>
            <p className="text-xs text-blue-700 mt-1">Integración directa</p>
          </div>
        </div>
      </div>

      {/* Meetings List */}
      <div className="space-y-6">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Meeting Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">{meeting.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {meeting.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      {meeting.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      {meeting.participants.join(', ')}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors">
                    Ver Transcripción
                  </button>
                  <button className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors">
                    Exportar PDF
                  </button>
                </div>
              </div>
            </div>

            {/* Meeting Content */}
            <div className="p-6 space-y-6">
              {/* Summary */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <FileText size={18} className="text-purple-600" />
                  Resumen Ejecutivo
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">{meeting.summary}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Key Points */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Puntos Clave</h4>
                  <div className="space-y-2">
                    {meeting.keyPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decisions */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Decisiones Tomadas</h4>
                  <div className="space-y-2">
                    {meeting.decisions.map((decision, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <CheckSquare size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{decision}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Items */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Action Items</h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Tarea</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Responsable</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Deadline</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {meeting.actionItems.map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">{item.task}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{item.owner}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{item.deadline}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getActionStatusColor(item.status)}`}>
                              {getActionStatusText(item.status)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Beneficios</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Transcripción Automática</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Whisper OpenAI para transcripción</li>
              <li>• Identificación de speakers</li>
              <li>• Soporte multilenguaje</li>
              <li>• Precisión 95%+</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Resumen Inteligente</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• LLM para generación de resúmenes</li>
              <li>• Extracción de puntos clave</li>
              <li>• Identificación de action items</li>
              <li>• Detección de decisiones</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Impacto</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Ahorro 5h/semana por ejecutivo</li>
              <li>• 100% trazabilidad de compromisos</li>
              <li>• Actas generadas automáticamente</li>
              <li>• Búsqueda semántica de reuniones</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingSummarizer;
