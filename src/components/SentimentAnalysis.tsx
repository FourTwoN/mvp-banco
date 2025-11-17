import { BarChart3, ThumbsUp, ThumbsDown, MessageCircle, TrendingUp, Smile, Frown, Meh } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SentimentAnalysis = () => {
  const sentimentTrend = [
    { month: 'Ene', positive: 65, neutral: 25, negative: 10 },
    { month: 'Feb', positive: 68, neutral: 23, negative: 9 },
    { month: 'Mar', positive: 72, neutral: 20, negative: 8 },
    { month: 'Abr', positive: 70, neutral: 22, negative: 8 },
    { month: 'May', positive: 75, neutral: 18, negative: 7 },
    { month: 'Jun', positive: 78, neutral: 16, negative: 6 },
  ];

  const feedbackSources = [
    { name: 'Encuestas', value: 35, color: '#3b82f6' },
    { name: 'Emails', value: 25, color: '#10b981' },
    { name: 'Redes Sociales', value: 20, color: '#f59e0b' },
    { name: 'Llamadas', value: 15, color: '#8b5cf6' },
    { name: 'Chat', value: 5, color: '#6b7280' },
  ];

  const recentFeedback = [
    {
      id: 'FB-2024-8392',
      source: 'Encuesta NPS',
      customer: 'Cliente #12345',
      sentiment: 'positive',
      score: 92,
      text: 'Excelente atención del equipo de préstamos. El proceso fue muy rápido y todo quedó claro.',
      category: 'Préstamos',
      date: '2024-11-16'
    },
    {
      id: 'FB-2024-8391',
      source: 'Twitter',
      customer: '@usuario_123',
      sentiment: 'negative',
      score: 15,
      text: 'Llevo 3 días esperando que me resuelvan un problema con mi tarjeta. Pésimo servicio.',
      category: 'Tarjetas',
      date: '2024-11-16'
    },
    {
      id: 'FB-2024-8390',
      source: 'Email',
      customer: 'Cliente #45678',
      sentiment: 'positive',
      score: 88,
      text: 'Me encanta la nueva app móvil, es muy intuitiva y rápida. Gran mejora.',
      category: 'App Móvil',
      date: '2024-11-15'
    },
    {
      id: 'FB-2024-8389',
      source: 'Llamada',
      customer: 'Cliente #78901',
      sentiment: 'neutral',
      score: 65,
      text: 'El servicio es aceptable pero podrían mejorar los tiempos de espera en sucursal.',
      category: 'Atención Presencial',
      date: '2024-11-15'
    },
  ];

  const metrics = [
    { label: 'NPS Score', value: '+67', icon: TrendingUp, color: 'blue', change: '+15 puntos' },
    { label: 'Sentimiento Positivo', value: '78%', icon: ThumbsUp, color: 'green', change: '+13%' },
    { label: 'Feedback Procesado', value: '12.4K', icon: MessageCircle, color: 'purple', change: 'Este mes' },
    { label: 'Tiempo de Respuesta', value: '2.3h', icon: BarChart3, color: 'orange', change: '-45%' },
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'negative':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'neutral':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Smile size={16} />;
      case 'negative':
        return <Frown size={16} />;
      case 'neutral':
        return <Meh size={16} />;
      default:
        return null;
    }
  };


  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Análisis de Sentimiento de Clientes</h1>
        </div>
        <p className="text-gray-600">
          NLP para análisis automático de feedback en tiempo real desde múltiples canales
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
              <div className="mt-2">
                <span className="text-xs font-medium text-green-600">{metric.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Evolución del Sentimiento</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sentimentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="positive" stroke="#10b981" strokeWidth={2} name="Positivo" />
              <Line type="monotone" dataKey="neutral" stroke="#f59e0b" strokeWidth={2} name="Neutral" />
              <Line type="monotone" dataKey="negative" stroke="#ef4444" strokeWidth={2} name="Negativo" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fuentes de Feedback</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={feedbackSources}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {feedbackSources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Feedback Reciente</h3>
          <p className="text-sm text-gray-600 mt-1">Análisis automático de sentimiento con NLP</p>
        </div>

        <div className="divide-y divide-gray-200">
          {recentFeedback.map((feedback) => (
            <div key={feedback.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${getSentimentColor(feedback.sentiment)}`}>
                    {getSentimentIcon(feedback.sentiment)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{feedback.source}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{feedback.customer}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{feedback.date}</span>
                    </div>
                    <span className="text-xs text-gray-600">{feedback.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      feedback.score >= 70 ? 'text-green-600' :
                      feedback.score >= 40 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {feedback.score}
                    </div>
                    <div className="text-xs text-gray-500">Score</div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-700 italic">"{feedback.text}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Insights and Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Insights Clave</h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <ThumbsUp className="text-green-600" size={16} />
                <h4 className="font-semibold text-green-900">Fortalezas</h4>
              </div>
              <p className="text-sm text-green-800">App móvil y proceso de préstamos muy valorados</p>
            </div>
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <ThumbsDown className="text-red-600" size={16} />
                <h4 className="font-semibold text-red-900">Áreas de Mejora</h4>
              </div>
              <p className="text-sm text-red-800">Tiempos de resolución en soporte de tarjetas</p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="text-blue-600" size={16} />
                <h4 className="font-semibold text-blue-900">Tendencias</h4>
              </div>
              <p className="text-sm text-blue-800">Incremento sostenido en satisfacción (+15% NPS en 6 meses)</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Automáticas</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Alertas en Tiempo Real</h4>
              <p className="text-sm text-gray-700">Notificación inmediata a equipos cuando se detecta sentimiento negativo</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Priorización Automática</h4>
              <p className="text-sm text-gray-700">Casos negativos se escalan automáticamente a managers</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Respuestas Sugeridas</h4>
              <p className="text-sm text-gray-700">IA genera respuestas personalizadas para cada feedback</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Análisis de Tendencias</h4>
              <p className="text-sm text-gray-700">Reportes semanales automáticos con insights accionables</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Beneficios</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">NLP Avanzado</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Análisis de sentimiento multilenguaje</li>
              <li>• Detección de emociones y tono</li>
              <li>• Extracción de temas y categorías</li>
              <li>• Procesamiento de contexto y sarcasmo</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Fuentes Integradas</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Encuestas NPS y CSAT</li>
              <li>• Emails y tickets de soporte</li>
              <li>• Redes sociales (Twitter, Facebook)</li>
              <li>• Transcripciones de llamadas y chat</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Impacto</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• NPS +15 puntos en 6 meses</li>
              <li>• Detección proactiva de problemas</li>
              <li>• Reducción 45% tiempo de respuesta</li>
              <li>• Mejora continua basada en datos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysis;
