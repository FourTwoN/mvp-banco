import { Brain, Target, TrendingUp, CreditCard, Home, PiggyBank } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PersonalizedRecommendations = () => {
  const conversionData = [
    { product: 'Tarjetas', baseline: 8, withAI: 18 },
    { product: 'Préstamos', baseline: 12, withAI: 22 },
    { product: 'Inversiones', baseline: 5, withAI: 15 },
    { product: 'Seguros', baseline: 6, withAI: 14 },
    { product: 'Hipotecas', baseline: 3, withAI: 8 },
  ];

  const customers = [
    {
      id: 'CUST-12345',
      name: 'María González',
      segment: 'Premium',
      age: 34,
      income: 450000,
      currentProducts: ['Cuenta Sueldo', 'Tarjeta Gold'],
      recommendations: [
        {
          product: 'Tarjeta Platinum',
          score: 94,
          reason: 'Perfil de gastos alto ($180K/mes), viajes frecuentes, beneficios aeropuerto',
          expectedRevenue: 45000,
          probability: 87,
          offer: 'Sin costo anual primer año + 50,000 millas bienvenida'
        },
        {
          product: 'Inversiones Plazo Fijo',
          score: 89,
          reason: 'Saldo promedio alto ($250K), sin productos de inversión, perfil conservador',
          expectedRevenue: 12000,
          probability: 78,
          offer: 'Tasa especial 6.5% mensual por 90 días'
        },
        {
          product: 'Seguro de Vida',
          score: 76,
          reason: 'Edad óptima, historial estable, sin seguro actual',
          expectedRevenue: 8500,
          probability: 65,
          offer: '20% descuento primeros 6 meses'
        }
      ]
    },
    {
      id: 'CUST-45678',
      name: 'Juan Pérez',
      segment: 'Gold',
      age: 28,
      income: 280000,
      currentProducts: ['Cuenta Corriente', 'Tarjeta Classic'],
      recommendations: [
        {
          product: 'Préstamo Personal',
          score: 91,
          reason: 'Búsqueda reciente "préstamo personal", score crediticio excelente (920)',
          expectedRevenue: 78000,
          probability: 82,
          offer: 'Tasa preferencial 39% TNA, aprobación inmediata'
        },
        {
          product: 'Cuenta Sueldo Premium',
          score: 85,
          reason: 'Cambio reciente de empleo, aumento salarial 40%',
          expectedRevenue: 15000,
          probability: 71,
          offer: 'Sin mantenimiento + tarjeta Gold gratis'
        }
      ]
    }
  ];

  const metrics = [
    { label: 'Conversión', value: '+45%', icon: Target, color: 'green' },
    { label: 'Cross-selling', value: '+30%', icon: TrendingUp, color: 'blue' },
    { label: 'Revenue Impact', value: '$2.4M', icon: Brain, color: 'purple' },
    { label: 'Clientes Impactados', value: '15.2K', icon: Target, color: 'orange' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    return 'text-yellow-600';
  };

  const getProductIcon = (product: string) => {
    if (product.includes('Tarjeta')) return CreditCard;
    if (product.includes('Préstamo') || product.includes('Hipoteca')) return Home;
    if (product.includes('Inversión') || product.includes('Plazo Fijo')) return PiggyBank;
    return Brain;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Brain className="text-indigo-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Recomendaciones Personalizadas</h1>
        </div>
        <p className="text-gray-600">
          Sistema de recomendación híbrido (collaborative + content-based) para sugerencias de productos personalizadas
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

      {/* Conversion Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasa de Conversión: Baseline vs Con IA</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={conversionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="product" />
            <YAxis label={{ value: 'Conversión %', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="baseline" fill="#9ca3af" name="Sin IA" />
            <Bar dataKey="withAI" fill="#8b5cf6" name="Con IA" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-900">
            Las recomendaciones personalizadas con IA mejoran la conversión entre 2x y 3x vs ofertas genéricas
          </p>
        </div>
      </div>

      {/* Customer Recommendations */}
      <div className="space-y-6">
        {customers.map((customer) => (
          <div key={customer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Customer Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-indigo-100">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{customer.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>{customer.segment}</span>
                    <span>•</span>
                    <span>{customer.age} años</span>
                    <span>•</span>
                    <span>Ingresos: ${customer.income.toLocaleString()}</span>
                  </div>
                  <div className="mt-2">
                    <p className="text-xs text-gray-500 mb-1">Productos actuales:</p>
                    <div className="flex flex-wrap gap-2">
                      {customer.currentProducts.map((product, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="p-6 space-y-4">
              <h4 className="font-semibold text-gray-900">Recomendaciones Personalizadas (Next Best Offer)</h4>
              <div className="space-y-4">
                {customer.recommendations.map((rec, idx) => {
                  const ProductIcon = getProductIcon(rec.product);
                  return (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg flex-shrink-0">
                          <ProductIcon size={24} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h5 className="font-semibold text-gray-900">{rec.product}</h5>
                              <p className="text-xs text-gray-500 mt-1">{rec.reason}</p>
                            </div>
                            <div className="text-right">
                              <div className={`text-3xl font-bold ${getScoreColor(rec.score)}`}>
                                {rec.score}
                              </div>
                              <div className="text-xs text-gray-500">Score</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mt-3 mb-3">
                            <div className="p-2 bg-green-50 rounded">
                              <p className="text-xs text-gray-600">Revenue Esperado</p>
                              <p className="text-sm font-semibold text-gray-900">${rec.expectedRevenue.toLocaleString()}/año</p>
                            </div>
                            <div className="p-2 bg-blue-50 rounded">
                              <p className="text-xs text-gray-600">Probabilidad Conversión</p>
                              <p className="text-sm font-semibold text-gray-900">{rec.probability}%</p>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg mb-3">
                            <p className="text-sm font-semibold text-purple-900 mb-1">Oferta Personalizada:</p>
                            <p className="text-sm text-purple-800">{rec.offer}</p>
                          </div>

                          <div className="flex gap-2">
                            <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">
                              Enviar Oferta
                            </button>
                            <button className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 transition-colors">
                              Ver Detalles
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cómo Funciona el Sistema</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Recopilación de Datos</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Análisis de datos transaccionales, demográficos, comportamiento digital, productos actuales
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Modelo Híbrido</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Collaborative filtering + Content-based + Deep Learning para máxima precisión
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Scoring y Ranking</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Cada producto recibe un score de probabilidad, se rankean y seleccionan top 3
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                4
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Personalización de Oferta</h4>
                <p className="text-sm text-gray-600 mt-1">
                  IA genera la oferta óptima (precio, beneficios, mensaje) para cada cliente
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Canales de Entrega</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">App Móvil</h4>
              <p className="text-sm text-gray-700">Banner personalizado en home, notificaciones push</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Email Marketing</h4>
              <p className="text-sm text-gray-700">Campañas segmentadas con ofertas personalizadas</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Chatbot</h4>
              <p className="text-sm text-gray-700">Sugerencias proactivas durante conversaciones</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Call Center</h4>
              <p className="text-sm text-gray-700">Script dinámico con mejores ofertas para cada cliente</p>
            </div>
            <div className="p-3 bg-pink-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Sucursales</h4>
              <p className="text-sm text-gray-700">Dashboard para ejecutivos con recomendaciones</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg p-6 border border-indigo-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Resultados</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Algoritmos</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Collaborative Filtering (Matrix Factorization)</li>
              <li>• Content-Based Filtering</li>
              <li>• Deep Learning (Neural Networks)</li>
              <li>• Ensemble de modelos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Optimización</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• A/B testing continuo</li>
              <li>• Bandits multi-armed para exploración</li>
              <li>• Re-entrenamiento semanal</li>
              <li>• Feedback loop automático</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Impacto</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• +45% conversión</li>
              <li>• +30% cross-selling</li>
              <li>• $2.4M revenue adicional/año</li>
              <li>• 15.2K clientes impactados</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedRecommendations;
