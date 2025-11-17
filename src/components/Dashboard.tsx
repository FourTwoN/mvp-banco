import { Shield, MessageSquare, FileText, TrendingUp, Scale, Users, BarChart3, Brain, Clock, CheckCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const fraudData = [
    { month: 'Ene', detected: 245, prevented: 189 },
    { month: 'Feb', detected: 287, prevented: 221 },
    { month: 'Mar', detected: 312, prevented: 298 },
    { month: 'Abr', detected: 198, prevented: 187 },
    { month: 'May', detected: 267, prevented: 252 },
    { month: 'Jun', detected: 289, prevented: 276 },
  ];

  const chatbotData = [
    { hour: '00h', queries: 45 },
    { hour: '04h', queries: 23 },
    { hour: '08h', queries: 189 },
    { hour: '12h', queries: 312 },
    { hour: '16h', queries: 267 },
    { hour: '20h', queries: 198 },
  ];

  const aiCapabilities = [
    { name: 'Detección de Fraude', value: 35, color: '#3b82f6' },
    { name: 'Asistente Virtual', value: 25, color: '#10b981' },
    { name: 'Procesamiento Docs', value: 20, color: '#f59e0b' },
    { name: 'Análisis de Riesgo', value: 20, color: '#ef4444' },
  ];

  const metrics = [
    {
      title: 'Detección de Fraude',
      value: '98.7%',
      subtitle: 'Precisión en tiempo real',
      icon: Shield,
      color: 'blue',
      change: '+12% vs mes anterior'
    },
    {
      title: 'Asistente Virtual',
      value: '24/7',
      subtitle: '45,000 consultas/mes',
      icon: MessageSquare,
      color: 'green',
      change: 'Reducción 68% tiempo respuesta'
    },
    {
      title: 'Procesamiento Docs',
      value: '2.3M',
      subtitle: 'Documentos procesados',
      icon: FileText,
      color: 'orange',
      change: 'Ahorro 82% tiempo manual'
    },
    {
      title: 'Análisis Crediticio',
      value: '< 1min',
      subtitle: 'Evaluación automática',
      icon: TrendingUp,
      color: 'purple',
      change: 'Reducción 95% tiempo decisión'
    },
  ];

  const useCases = [
    {
      icon: Shield,
      title: 'Detección de Fraude en Tiempo Real',
      description: 'Análisis de transacciones con ML para identificar patrones sospechosos instantáneamente.',
      benefits: ['98.7% precisión', 'Detección < 1 segundo', 'Reducción 85% falsos positivos'],
      implementation: 'Modelos en cloud o on-premise, integración API REST'
    },
    {
      icon: MessageSquare,
      title: 'Asistente Virtual Inteligente',
      description: 'Chatbot con NLP para atención al cliente 24/7, integrado en web, móvil y WhatsApp.',
      benefits: ['Disponibilidad 24/7', 'Reducción 68% tiempo respuesta', 'Satisfacción 92%'],
      implementation: 'LLM personalizado con datos del banco, despliegue seguro'
    },
    {
      icon: FileText,
      title: 'Procesamiento Inteligente de Documentos',
      description: 'OCR + NLP para extraer y validar información de documentos automáticamente.',
      benefits: ['82% ahorro tiempo', 'Onboarding 1 día vs 5', '99.2% precisión extracción'],
      implementation: 'Azure Form Recognizer, AWS Textract o solución custom'
    },
    {
      icon: TrendingUp,
      title: 'Análisis de Riesgo Crediticio',
      description: 'Modelos predictivos para evaluar riesgo y aprobar préstamos automáticamente.',
      benefits: ['Decisión < 1 minuto', 'Reducción 40% morosidad', 'Análisis 200+ variables'],
      implementation: 'Modelos XGBoost/Random Forest, integración con core bancario'
    },
    {
      icon: Scale,
      title: 'Compliance y Anti-Money Laundering',
      description: 'Monitoreo automático de transacciones para cumplimiento regulatorio y detección AML.',
      benefits: ['100% cobertura', 'Reducción 60% falsos positivos', 'Reportes automáticos'],
      implementation: 'Integración con sistemas SARLAFT, modelos supervisados'
    },
    {
      icon: BarChart3,
      title: 'Análisis de Sentimiento',
      description: 'Análisis de feedback de clientes en tiempo real para mejorar servicios.',
      benefits: ['Detección proactiva problemas', 'NPS +15 puntos', 'Respuesta inmediata'],
      implementation: 'NLP sobre emails, calls, redes sociales y encuestas'
    },
    {
      icon: Users,
      title: 'Predicción de Abandono de Clientes',
      description: 'Identificación temprana de clientes en riesgo de abandono para retención proactiva.',
      benefits: ['Predicción 90 días anticipación', 'Retención +35%', 'ROI 8x'],
      implementation: 'Modelos de ML con datos transaccionales y comportamentales'
    },
    {
      icon: Clock,
      title: 'Resúmenes Automáticos de Reuniones',
      description: 'Transcripción y resumen automático de reuniones con extracción de action items.',
      benefits: ['Ahorro 5h/semana por ejecutivo', 'Actas automáticas', '100% trazabilidad'],
      implementation: 'Whisper para transcripción + LLM para resumen'
    },
    {
      icon: Brain,
      title: 'Recomendaciones Personalizadas',
      description: 'Sistema de recomendación de productos bancarios basado en perfil y comportamiento.',
      benefits: ['Conversión +45%', 'Cross-selling +30%', 'Experiencia personalizada'],
      implementation: 'Sistema de recomendación híbrido (collaborative + content-based)'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Soluciones de IA para BIND</h1>
        <p className="text-gray-600 mt-2">
          Plataforma integral de Inteligencia Artificial para optimizar procesos bancarios y mejorar la experiencia del cliente
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            orange: 'bg-orange-100 text-orange-600',
            purple: 'bg-purple-100 text-purple-600',
          };
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                  <Icon size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
              <p className="text-sm font-medium text-gray-700 mt-1">{metric.title}</p>
              <p className="text-xs text-gray-500 mt-1">{metric.subtitle}</p>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-green-600 font-medium">{metric.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detección de Fraude - Últimos 6 Meses</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={fraudData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="detected" stroke="#3b82f6" strokeWidth={2} name="Detectados" />
              <Line type="monotone" dataKey="prevented" stroke="#10b981" strokeWidth={2} name="Prevenidos" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Consultas Asistente Virtual - Hoy</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chatbotData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="queries" fill="#10b981" name="Consultas" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Distribution */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución de Casos de Uso de IA</h3>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={aiCapabilities}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {aiCapabilities.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Use Cases Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Casos de Uso Detallados</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg flex-shrink-0">
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{useCase.description}</p>

                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Beneficios Clave</h4>
                      <div className="space-y-1">
                        {useCase.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <h4 className="text-xs font-semibold text-gray-700 mb-1 uppercase">Implementación</h4>
                      <p className="text-xs text-gray-500">{useCase.implementation}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-lg shadow-md p-8 text-white">
        <h2 className="text-2xl font-bold mb-3">Implementación y Soporte</h2>
        <p className="text-blue-100 mb-6">
          42N ofrece consultoría integral, capacitación y soporte continuo para implementar estas soluciones de IA en BIND.
          Todas las soluciones pueden desplegarse en cloud (Azure, AWS, GCP) o on-premise según requisitos de seguridad y compliance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-800/50 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Consultoría Estratégica</h3>
            <p className="text-sm text-blue-100">Análisis de procesos y roadmap de implementación de IA</p>
          </div>
          <div className="bg-blue-800/50 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Capacitación Técnica</h3>
            <p className="text-sm text-blue-100">Training para equipos en tecnologías de IA y ML</p>
          </div>
          <div className="bg-blue-800/50 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Soporte Continuo</h3>
            <p className="text-sm text-blue-100">Monitoreo, optimización y evolución de modelos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
