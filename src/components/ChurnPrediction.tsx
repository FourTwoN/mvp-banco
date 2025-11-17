import { Users, AlertTriangle, TrendingDown, Target, Phone, Mail } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ChurnPrediction = () => {
  const churnTrend = [
    { month: 'Ene', predicted: 234, actual: 189, retained: 45 },
    { month: 'Feb', predicted: 198, actual: 156, retained: 42 },
    { month: 'Mar', predicted: 212, actual: 145, retained: 67 },
    { month: 'Abr', predicted: 187, actual: 123, retained: 64 },
    { month: 'May', predicted: 176, actual: 112, retained: 64 },
    { month: 'Jun', predicted: 165, actual: 98, retained: 67 },
  ];

  const riskSegments = [
    { segment: 'Riesgo Muy Alto (0-30 días)', count: 45, percentage: 15, color: '#ef4444' },
    { segment: 'Riesgo Alto (31-60 días)', count: 78, percentage: 26, color: '#f59e0b' },
    { segment: 'Riesgo Medio (61-90 días)', count: 123, percentage: 41, color: '#fbbf24' },
    { segment: 'Bajo Riesgo (>90 días)', count: 54, percentage: 18, color: '#10b981' },
  ];

  const atRiskCustomers = [
    {
      id: 'CUST-12345',
      name: 'María González',
      segment: 'Premium',
      churnRisk: 92,
      daysEstimated: 15,
      reasons: ['Reducción actividad 85%', 'Consultas sobre competencia', 'Quejas recientes'],
      value: 450000,
      products: ['Cuenta Sueldo', 'Tarjeta Platinum', 'Inversiones'],
      lastContact: '2024-10-28',
      status: 'contacted'
    },
    {
      id: 'CUST-45678',
      name: 'Juan Pérez',
      segment: 'Gold',
      churnRisk: 87,
      daysEstimated: 22,
      reasons: ['Sin transacciones 30 días', 'Nueva cuenta en competencia', 'Reducción saldo'],
      value: 280000,
      products: ['Cuenta Corriente', 'Tarjeta Gold'],
      lastContact: '2024-11-05',
      status: 'pending'
    },
    {
      id: 'CUST-78901',
      name: 'Carlos Rodríguez',
      segment: 'Standard',
      churnRisk: 76,
      daysEstimated: 45,
      reasons: ['Frecuencia reducida', 'Quejas servicio', 'Interés en préstamo rechazado'],
      value: 120000,
      products: ['Cuenta Ahorro', 'Tarjeta Classic'],
      lastContact: '2024-11-12',
      status: 'offer_sent'
    },
    {
      id: 'CUST-23456',
      name: 'Ana Martínez',
      segment: 'Premium',
      churnRisk: 68,
      daysEstimated: 60,
      reasons: ['Menor uso tarjeta', 'Comparación de tasas', 'Sin productos nuevos 24m'],
      value: 380000,
      products: ['Cuenta Premium', 'Tarjeta Platinum', 'Préstamo Personal'],
      lastContact: '-',
      status: 'pending'
    },
  ];

  const metrics = [
    { label: 'Clientes en Riesgo', value: '300', icon: AlertTriangle, color: 'red' },
    { label: 'Tasa de Retención', value: '35%', icon: Target, color: 'green' },
    { label: 'Valor en Riesgo', value: '$1.2M', icon: TrendingDown, color: 'orange' },
    { label: 'ROI Programa', value: '8x', icon: Users, color: 'blue' },
  ];

  const getRiskColor = (risk: number) => {
    if (risk >= 80) return 'text-red-600';
    if (risk >= 60) return 'text-orange-600';
    if (risk >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'contacted':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'offer_sent':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'retained':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'contacted':
        return 'Contactado';
      case 'offer_sent':
        return 'Oferta Enviada';
      case 'pending':
        return 'Pendiente';
      case 'retained':
        return 'Retenido';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Users className="text-red-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Predicción de Abandono de Clientes</h1>
        </div>
        <p className="text-gray-600">
          ML para identificar clientes en riesgo de abandono con 90 días de anticipación y estrategias de retención
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            red: 'bg-red-100 text-red-600',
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
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Predicción vs Realidad</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={churnTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="predicted" stroke="#ef4444" strokeWidth={2} name="Predicho" strokeDasharray="5 5" />
              <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} name="Real" />
              <Line type="monotone" dataKey="retained" stroke="#10b981" strokeWidth={2} name="Retenidos" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              35% de tasa de retención - 397 clientes salvados en 6 meses
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Segmentación por Riesgo</h3>
          <div className="space-y-3">
            {riskSegments.map((segment, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">{segment.segment}</span>
                  <span className="font-semibold text-gray-900">{segment.count} clientes</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${segment.percentage}%`, backgroundColor: segment.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* At-Risk Customers */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Clientes en Alto Riesgo</h3>
          <p className="text-sm text-gray-600 mt-1">Requieren acción inmediata de retención</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Riesgo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Días Estimados</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {atRiskCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                    <div className="text-xs text-gray-500">{customer.id} • {customer.segment}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-2xl font-bold ${getRiskColor(customer.churnRisk)}`}>
                      {customer.churnRisk}%
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-red-600">
                      ~{customer.daysEstimated} días
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">
                      ${customer.value.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(customer.status)}`}>
                      {getStatusText(customer.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Phone size={16} />
                      </button>
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Mail size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ejemplo: {atRiskCustomers[0].name}</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Razones de Riesgo:</h4>
              <div className="space-y-2">
                {atRiskCustomers[0].reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm">
                    <AlertTriangle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Productos Actuales:</h4>
              <div className="flex flex-wrap gap-2">
                {atRiskCustomers[0].products.map((product, idx) => (
                  <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {product}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estrategias de Retención Sugeridas</h3>
          <div className="space-y-2">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Oferta Personalizada</h4>
              <p className="text-sm text-gray-700">Tasa preferencial 3% menor en préstamo personal</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Upgrade de Producto</h4>
              <p className="text-sm text-gray-700">Tarjeta Black sin costo por 12 meses</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Beneficios Exclusivos</h4>
              <p className="text-sm text-gray-700">Acceso a lounge aeropuerto + cashback 5%</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Contacto Proactivo</h4>
              <p className="text-sm text-gray-700">Llamada de executive para resolver inquietudes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-6 border border-red-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Resultados</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Modelos Predictivos</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 200+ variables comportamentales</li>
              <li>• Predicción 90 días anticipación</li>
              <li>• Actualización diaria de scores</li>
              <li>• Precisión 88% en predicción</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Estrategias Automáticas</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Ofertas personalizadas por IA</li>
              <li>• Alertas automáticas a managers</li>
              <li>• Campañas de retención segmentadas</li>
              <li>• A/B testing de estrategias</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Impacto</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 35% tasa de retención</li>
              <li>• ROI 8x del programa</li>
              <li>• $1.2M valor protegido/mes</li>
              <li>• 397 clientes salvados en 6m</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChurnPrediction;
