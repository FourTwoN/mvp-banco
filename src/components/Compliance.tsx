import { Scale, AlertTriangle, CheckCircle, Eye, Flag, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Compliance = () => {
  const alertsTrend = [
    { month: 'Ene', alerts: 1234, resolved: 1189 },
    { month: 'Feb', alerts: 1156, resolved: 1123 },
    { month: 'Mar', alerts: 987, resolved: 965 },
    { month: 'Abr', alerts: 876, resolved: 859 },
    { month: 'May', alerts: 756, resolved: 745 },
    { month: 'Jun', alerts: 678, resolved: 669 },
  ];

  const riskCategories = [
    { category: 'AML Alto Riesgo', count: 45, severity: 'high' },
    { category: 'Transacciones Sospechosas', count: 123, severity: 'high' },
    { category: 'Actividad Inusual', count: 234, severity: 'medium' },
    { category: 'Inconsistencias', count: 156, severity: 'medium' },
    { category: 'Monitoreo Rutinario', count: 567, severity: 'low' },
  ];

  const alerts = [
    {
      id: 'AML-2024-8392',
      customer: 'Cliente #12345',
      type: 'Transacciones múltiples bajo umbral',
      severity: 'high',
      amount: 487500,
      status: 'investigating',
      flaggedDate: '2024-11-15',
      description: 'Serie de 15 transacciones de ~$30,000 en 48 horas'
    },
    {
      id: 'AML-2024-8391',
      customer: 'Cliente #45678',
      type: 'País de alto riesgo',
      severity: 'high',
      amount: 1200000,
      status: 'investigating',
      flaggedDate: '2024-11-15',
      description: 'Transferencia internacional a jurisdicción no cooperante'
    },
    {
      id: 'AML-2024-8390',
      customer: 'Cliente #78901',
      type: 'Cambio de patrón de comportamiento',
      severity: 'medium',
      amount: 350000,
      status: 'resolved',
      flaggedDate: '2024-11-14',
      description: 'Actividad transaccional 5x superior al promedio histórico'
    },
    {
      id: 'AML-2024-8389',
      customer: 'Cliente #23456',
      type: 'Operaciones circulares',
      severity: 'high',
      amount: 890000,
      status: 'escalated',
      flaggedDate: '2024-11-14',
      description: 'Fondos transferidos entre cuentas relacionadas sin propósito claro'
    },
  ];

  const metrics = [
    { label: 'Transacciones Monitoreadas', value: '2.4M/día', icon: Eye, color: 'blue' },
    { label: 'Alertas Generadas', value: '678', icon: AlertTriangle, color: 'orange' },
    { label: 'Falsos Positivos', value: '-60%', icon: TrendingDown, color: 'green' },
    { label: 'Reportes Automáticos', value: '45', icon: Flag, color: 'purple' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'investigating':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'escalated':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Media';
      case 'low':
        return 'Baja';
      default:
        return severity;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'Resuelto';
      case 'investigating':
        return 'Investigando';
      case 'escalated':
        return 'Escalado';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Scale className="text-indigo-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Compliance y Anti-Money Laundering</h1>
        </div>
        <p className="text-gray-600">
          Monitoreo automático de transacciones para cumplimiento regulatorio, detección AML y prevención de lavado de activos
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendencia de Alertas</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={alertsTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={2} name="Alertas Generadas" />
              <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} name="Resueltas" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              Reducción del 45% en alertas en los últimos 6 meses gracias a la mejora continua de los modelos
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categorías de Riesgo</h3>
          <div className="space-y-3">
            {riskCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    category.severity === 'high' ? 'bg-red-500' :
                    category.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <span className="text-sm font-medium text-gray-900">{category.category}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{category.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Alertas Recientes</h3>
          <p className="text-sm text-gray-600 mt-1">Monitoreo continuo y análisis automático de transacciones</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID / Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente / Tipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Severidad</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {alerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{alert.id}</div>
                    <div className="text-xs text-gray-500">{alert.flaggedDate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{alert.customer}</div>
                    <div className="text-xs text-gray-600">{alert.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">${alert.amount.toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                      <AlertTriangle size={12} />
                      {getSeverityText(alert.severity)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(alert.status)}`}>
                      {alert.status === 'resolved' && <CheckCircle size={12} />}
                      {getStatusText(alert.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                      Ver detalles
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alert Detail Example */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ejemplo de Análisis Detallado</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-red-600" size={20} />
                <h4 className="font-semibold text-red-900">Alerta de Alto Riesgo</h4>
              </div>
              <p className="text-sm text-red-800">{alerts[0].description}</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Señales Detectadas:</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Estructuración de transacciones (smurfing)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Montos justo por debajo del umbral de reporte</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Patrón temporal sospechoso (48 horas)</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Sin justificación económica aparente</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Acciones Recomendadas:</h4>
            <div className="space-y-2">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">1. Revisión inmediata por oficial de compliance</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">2. Solicitar documentación justificativa al cliente</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">3. Evaluar generación de Reporte de Operación Sospechosa (ROS)</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">4. Considerar bloqueo temporal preventivo</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Generar ROS
              </button>
              <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                Archivar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg p-6 border border-indigo-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Capacidades del Sistema</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Detección Automática</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Monitoreo 24/7 de todas las transacciones</li>
              <li>• Patrones de lavado (smurfing, structuring)</li>
              <li>• Análisis de redes y grafos</li>
              <li>• Scoring de riesgo en tiempo real</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Cumplimiento Regulatorio</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• UIF (Unidad de Información Financiera)</li>
              <li>• BCRA normativas AML/CFT</li>
              <li>• KYC/CDD automatizado</li>
              <li>• Generación automática de ROS</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Inteligencia Artificial</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Machine Learning para detección de anomalías</li>
              <li>• Reducción 60% de falsos positivos</li>
              <li>• Aprendizaje de nuevos patrones</li>
              <li>• Explicabilidad de alertas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compliance;
