import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Clock, MapPin, DollarSign, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FraudDetection = () => {
  const [selectedTransaction, setSelectedTransaction] = useState<number | null>(null);

  const realtimeData = [
    { time: '10:00', transactions: 234, frauds: 3 },
    { time: '10:15', transactions: 198, frauds: 2 },
    { time: '10:30', transactions: 276, frauds: 5 },
    { time: '10:45', transactions: 312, frauds: 4 },
    { time: '11:00', transactions: 289, frauds: 1 },
    { time: '11:15', transactions: 267, frauds: 3 },
  ];

  const fraudPatterns = [
    { pattern: 'Transacciones múltiples', count: 145, severity: 'high' },
    { pattern: 'Ubicación inusual', count: 89, severity: 'medium' },
    { pattern: 'Monto atípico', count: 67, severity: 'high' },
    { pattern: 'Hora inusual', count: 45, severity: 'low' },
    { pattern: 'Dispositivo nuevo', count: 34, severity: 'medium' },
  ];

  const transactions = [
    {
      id: 'TRX-2024-8392',
      amount: 47500.00,
      currency: 'ARS',
      merchant: 'Tienda Electrónica Online',
      location: 'Buenos Aires, Argentina',
      time: '11:23:45',
      status: 'blocked',
      riskScore: 94,
      flags: ['Monto inusualmente alto', 'Primer transacción con comercio', 'Ubicación diferente a habitual'],
      cardLast4: '4532',
      device: 'Móvil - Chrome Android',
      category: 'Electrónica'
    },
    {
      id: 'TRX-2024-8391',
      amount: 2340.00,
      currency: 'ARS',
      merchant: 'Supermercado Central',
      location: 'Córdoba, Argentina',
      time: '11:15:32',
      status: 'approved',
      riskScore: 12,
      flags: [],
      cardLast4: '4532',
      device: 'Móvil - iOS Safari',
      category: 'Supermercado'
    },
    {
      id: 'TRX-2024-8390',
      amount: 156700.00,
      currency: 'ARS',
      merchant: 'Joyería Premium',
      location: 'Rosario, Argentina',
      time: '11:08:19',
      status: 'reviewing',
      riskScore: 87,
      flags: ['Monto alto', 'Comercio de alto riesgo', 'Velocidad transaccional'],
      cardLast4: '8821',
      device: 'Web - Desktop',
      category: 'Joyería'
    },
    {
      id: 'TRX-2024-8389',
      amount: 8900.00,
      currency: 'ARS',
      merchant: 'Estación de Servicio YPF',
      location: 'Buenos Aires, Argentina',
      time: '10:56:41',
      status: 'approved',
      riskScore: 8,
      flags: [],
      cardLast4: '4532',
      device: 'POS Terminal',
      category: 'Combustible'
    },
    {
      id: 'TRX-2024-8388',
      amount: 234000.00,
      currency: 'ARS',
      merchant: 'Transferencia Internacional',
      location: 'Paraguay',
      time: '10:42:15',
      status: 'blocked',
      riskScore: 98,
      flags: ['País de alto riesgo', 'Monto muy alto', 'Sin historial previo', 'Datos inconsistentes'],
      cardLast4: '7643',
      device: 'Web - Desktop',
      category: 'Transferencia'
    },
  ];

  const metrics = [
    { label: 'Precisión del Modelo', value: '98.7%', icon: TrendingUp, color: 'blue' },
    { label: 'Tiempo de Análisis', value: '< 100ms', icon: Clock, color: 'green' },
    { label: 'Fraudes Detectados Hoy', value: '23', icon: Shield, color: 'red' },
    { label: 'Dinero Protegido', value: '$2.4M', icon: DollarSign, color: 'purple' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'blocked':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'approved':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'reviewing':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'blocked':
        return 'Bloqueada';
      case 'approved':
        return 'Aprobada';
      case 'reviewing':
        return 'En Revisión';
      default:
        return status;
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Detección de Fraude en Tiempo Real</h1>
        </div>
        <p className="text-gray-600">
          Sistema de Machine Learning que analiza transacciones en menos de 100ms, identificando patrones sospechosos con 98.7% de precisión
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            red: 'bg-red-100 text-red-600',
            purple: 'bg-purple-100 text-purple-600',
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

      {/* Real-time Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad en Tiempo Real</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={realtimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} name="Transacciones" />
              <Line type="monotone" dataKey="frauds" stroke="#ef4444" strokeWidth={2} name="Fraudes" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Patrones de Fraude Detectados</h3>
          <div className="space-y-3">
            {fraudPatterns.map((pattern, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    pattern.severity === 'high' ? 'bg-red-500' :
                    pattern.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <span className="text-sm text-gray-700">{pattern.pattern}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{pattern.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Transacciones Monitoreadas</h3>
          <p className="text-sm text-gray-600 mt-1">Análisis en tiempo real de todas las transacciones</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID / Hora</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Comercio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Riesgo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((tx, index) => (
                <tr key={tx.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedTransaction(index)}>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{tx.id}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock size={12} />
                      {tx.time}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{tx.merchant}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={12} />
                      {tx.location}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">${tx.amount.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">{tx.currency}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-lg font-bold ${getRiskColor(tx.riskScore)}`}>
                      {tx.riskScore}%
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(tx.status)}`}>
                      {tx.status === 'approved' && <CheckCircle size={12} />}
                      {tx.status === 'blocked' && <AlertTriangle size={12} />}
                      {getStatusText(tx.status)}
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

      {/* Transaction Detail */}
      {selectedTransaction !== null && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Detalle de Análisis</h3>
            <button
              onClick={() => setSelectedTransaction(null)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Cerrar
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Información de la Transacción</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">ID:</span>
                    <span className="font-medium text-gray-900">{transactions[selectedTransaction].id}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tarjeta:</span>
                    <span className="font-medium text-gray-900">**** {transactions[selectedTransaction].cardLast4}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Dispositivo:</span>
                    <span className="font-medium text-gray-900">{transactions[selectedTransaction].device}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Categoría:</span>
                    <span className="font-medium text-gray-900">{transactions[selectedTransaction].category}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Señales de Riesgo Detectadas</h4>
                {transactions[selectedTransaction].flags.length > 0 ? (
                  <div className="space-y-2">
                    {transactions[selectedTransaction].flags.map((flag, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <AlertTriangle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{flag}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle size={16} />
                    <span>No se detectaron señales de riesgo</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Cómo Funciona</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Tecnología</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Modelos de Machine Learning (XGBoost, Random Forest)</li>
              <li>• Análisis de 200+ variables en tiempo real</li>
              <li>• Deep Learning para detección de patrones complejos</li>
              <li>• Actualización continua con feedback</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Despliegue</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Cloud (AWS, Azure, GCP) o On-Premise</li>
              <li>• API REST para integración</li>
              <li>• Latencia ultra baja (&lt; 100ms)</li>
              <li>• Alta disponibilidad 99.99%</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Privacidad y Seguridad</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Datos encriptados en tránsito y reposo</li>
              <li>• Cumplimiento GDPR, PCI-DSS</li>
              <li>• Modelos entrenados con datos anonimizados</li>
              <li>• Auditoría completa de decisiones</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FraudDetection;
