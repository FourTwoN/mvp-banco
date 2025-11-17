import { TrendingUp, User, DollarSign, AlertTriangle, CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const CreditRisk = () => {
  const riskDistribution = [
    { risk: 'Muy Bajo', count: 2345, color: '#10b981', percentage: 35 },
    { risk: 'Bajo', count: 1890, color: '#3b82f6', percentage: 28 },
    { risk: 'Medio', count: 1234, color: '#f59e0b', percentage: 18 },
    { risk: 'Alto', count: 892, color: '#ef4444', percentage: 13 },
    { risk: 'Muy Alto', count: 432, color: '#dc2626', percentage: 6 },
  ];

  const approvalTrends = [
    { month: 'Ene', approved: 1234, rejected: 234 },
    { month: 'Feb', approved: 1456, rejected: 198 },
    { month: 'Mar', approved: 1567, rejected: 176 },
    { month: 'Abr', approved: 1689, rejected: 145 },
    { month: 'May', approved: 1789, rejected: 134 },
    { month: 'Jun', approved: 1890, rejected: 123 },
  ];

  const applications = [
    {
      id: 'LOAN-2024-8392',
      applicant: 'María González',
      amount: 500000,
      type: 'Préstamo Personal',
      riskScore: 92,
      status: 'approved',
      decision: 'Aprobado automáticamente',
      processingTime: '45s',
      factors: {
        income: 95,
        creditHistory: 98,
        debt: 88,
        employment: 90,
        behavior: 93,
      }
    },
    {
      id: 'LOAN-2024-8391',
      applicant: 'Juan Pérez',
      amount: 1200000,
      type: 'Préstamo Hipotecario',
      riskScore: 78,
      status: 'approved',
      decision: 'Aprobado con condiciones',
      processingTime: '52s',
      factors: {
        income: 85,
        creditHistory: 82,
        debt: 70,
        employment: 88,
        behavior: 80,
      }
    },
    {
      id: 'LOAN-2024-8390',
      applicant: 'Carlos Rodríguez',
      amount: 800000,
      type: 'Préstamo Personal',
      riskScore: 45,
      status: 'rejected',
      decision: 'Rechazado - Alto riesgo',
      processingTime: '38s',
      factors: {
        income: 45,
        creditHistory: 40,
        debt: 35,
        employment: 50,
        behavior: 55,
      }
    },
    {
      id: 'LOAN-2024-8389',
      applicant: 'Ana Martínez',
      amount: 300000,
      type: 'Préstamo Automotor',
      riskScore: 68,
      status: 'review',
      decision: 'Requiere revisión manual',
      processingTime: '48s',
      factors: {
        income: 75,
        creditHistory: 65,
        debt: 60,
        employment: 70,
        behavior: 72,
      }
    },
  ];

  const metrics = [
    { label: 'Tiempo de Decisión', value: '< 1 min', icon: Clock, color: 'green' },
    { label: 'Tasa de Aprobación', value: '87%', icon: CheckCircle, color: 'blue' },
    { label: 'Reducción Morosidad', value: '-40%', icon: TrendingUp, color: 'purple' },
    { label: 'Variables Analizadas', value: '200+', icon: BarChart3, color: 'orange' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'review':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'Muy Bajo';
    if (score >= 60) return 'Bajo';
    if (score >= 40) return 'Medio';
    return 'Alto';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="text-purple-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Análisis de Riesgo Crediticio</h1>
        </div>
        <p className="text-gray-600">
          Evaluación automática de préstamos con Machine Learning, analizando 200+ variables en menos de 1 minuto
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
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución de Riesgo</h3>
          <div className="space-y-3">
            {riskDistribution.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{item.risk}</span>
                  <span className="font-semibold text-gray-900">{item.count} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tendencia de Aprobaciones</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={approvalTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="approved" fill="#10b981" name="Aprobados" />
              <Bar dataKey="rejected" fill="#ef4444" name="Rechazados" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Solicitudes Recientes</h3>
          <p className="text-sm text-gray-600 mt-1">Análisis automático y decisión en tiempo real</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID / Solicitante</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo / Monto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score de Riesgo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiempo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{app.id}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <User size={12} />
                      {app.applicant}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{app.type}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <DollarSign size={12} />
                      ${app.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`text-2xl font-bold ${getRiskColor(app.riskScore)}`}>
                        {app.riskScore}
                      </div>
                      <div className="text-xs text-gray-500">
                        Riesgo<br />{getRiskLabel(app.riskScore)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                      {app.status === 'approved' && <CheckCircle size={12} />}
                      {app.status === 'rejected' && <AlertTriangle size={12} />}
                      {app.decision}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock size={14} />
                      {app.processingTime}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Analysis Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Factores de Riesgo Analizados</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={applications[0].factors ? [
              { factor: 'Ingresos', value: applications[0].factors.income },
              { factor: 'Historial', value: applications[0].factors.creditHistory },
              { factor: 'Deuda', value: applications[0].factors.debt },
              { factor: 'Empleo', value: applications[0].factors.employment },
              { factor: 'Comportamiento', value: applications[0].factors.behavior },
            ] : []}>
              <PolarGrid />
              <PolarAngleAxis dataKey="factor" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Score" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Variables Consideradas</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Datos Demográficos</h4>
              <p className="text-sm text-gray-700">Edad, ubicación, nivel educativo, composición familiar</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Historial Financiero</h4>
              <p className="text-sm text-gray-700">Comportamiento crediticio, morosidad histórica, Veraz/BCRA</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Situación Actual</h4>
              <p className="text-sm text-gray-700">Ingresos, deudas actuales, ratio deuda/ingreso, gastos</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Comportamiento Bancario</h4>
              <p className="text-sm text-gray-700">Uso de productos, antigüedad, transaccionalidad, ahorros</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Beneficios</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Modelos de ML</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• XGBoost y Random Forest</li>
              <li>• Redes neuronales profundas</li>
              <li>• Ensemble de modelos</li>
              <li>• Actualización continua</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Beneficios</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Decisión en menos de 1 minuto</li>
              <li>• Reducción 40% morosidad</li>
              <li>• 87% tasa de aprobación</li>
              <li>• Experiencia digital completa</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Integración</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• API REST con core bancario</li>
              <li>• Consulta a bureaus de crédito</li>
              <li>• Dashboard de monitoreo</li>
              <li>• Explicabilidad de decisiones (XAI)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditRisk;
