import { useState } from 'react';
import { MessageSquare, Send, Bot, User, Clock, ThumbsUp, ThumbsDown, Globe, Smartphone, MessageCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const VirtualAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hola, soy el Asistente Virtual de BIND. ¿En qué puedo ayudarte hoy?', timestamp: '10:30' },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const conversationData = [
    { hour: '00-04h', queries: 234 },
    { hour: '04-08h', queries: 567 },
    { hour: '08-12h', queries: 1890 },
    { hour: '12-16h', queries: 2345 },
    { hour: '16-20h', queries: 1987 },
    { hour: '20-24h', queries: 876 },
  ];

  const queryTypes = [
    { name: 'Consultas de Saldo', value: 35, color: '#3b82f6' },
    { name: 'Transferencias', value: 25, color: '#10b981' },
    { name: 'Préstamos', value: 20, color: '#f59e0b' },
    { name: 'Tarjetas', value: 15, color: '#8b5cf6' },
    { name: 'Otros', value: 5, color: '#6b7280' },
  ];

  const metrics = [
    { label: 'Consultas/Mes', value: '45,000', change: '+23%', color: 'blue' },
    { label: 'Tiempo Respuesta', value: '1.2 seg', change: '-68%', color: 'green' },
    { label: 'Satisfacción', value: '92%', change: '+8%', color: 'purple' },
    { label: 'Resolución 1ra Int.', value: '78%', change: '+15%', color: 'orange' },
  ];

  const commonQuestions = [
    '¿Cuál es mi saldo actual?',
    '¿Cómo solicito un préstamo?',
    '¿Cómo hago una transferencia?',
    '¿Dónde están las sucursales?',
  ];

  const sampleConversations = [
    {
      user: '¿Cuál es mi saldo actual?',
      assistant: 'Tu saldo actual en cuenta corriente es de $127,450.32 ARS. Tu cuenta de ahorro tiene $45,890.15 ARS. ¿Necesitas información adicional sobre tus cuentas?',
    },
    {
      user: '¿Cómo puedo solicitar un préstamo personal?',
      assistant: 'Para solicitar un préstamo personal, puedes hacerlo de forma 100% digital en nuestra app móvil. El proceso toma menos de 5 minutos. Necesitarás: DNI, últimos 3 recibos de sueldo y CBU. La aprobación es inmediata mediante nuestro sistema de análisis automático. ¿Te gustaría que te envíe el link para iniciar tu solicitud?',
    },
    {
      user: 'Sí, por favor',
      assistant: 'Perfecto. Te envié el link por SMS al 11-XXXX-5678. También puedes acceder desde el menú "Préstamos" en la app. Recuerda que tenemos tasas preferenciales desde 39% TNA para clientes como tú. ¿Hay algo más en lo que pueda ayudarte?',
    },
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newUserMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
    };

    const responses = [
      'Entiendo tu consulta. Déjame verificar esa información para ti...',
      'Por supuesto, puedo ayudarte con eso. Tu saldo actual es de $127,450.32 ARS.',
      'Para realizar esa operación, necesitarás tu token digital. ¿Lo tienes a mano?',
      'Claro, las sucursales más cercanas a tu ubicación son: Sucursal Centro (500m) y Sucursal Norte (1.2km).',
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const newAssistantMessage = {
      role: 'assistant',
      content: randomResponse,
      timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newUserMessage, newAssistantMessage]);
    setInputMessage('');
  };

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <MessageSquare className="text-green-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Asistente Virtual Inteligente</h1>
        </div>
        <p className="text-gray-600">
          Chatbot con NLP avanzado para atención al cliente 24/7, integrado en múltiples canales
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          return (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
              <p className="text-sm text-gray-600 mt-1">{metric.label}</p>
              <div className="mt-2">
                <span className={`text-xs font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change} vs mes anterior
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Demo Chat + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Demo */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-[600px]">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 flex items-center gap-3">
              <Bot size={24} />
              <div>
                <h3 className="font-semibold">Asistente Virtual BIND</h3>
                <p className="text-xs text-green-100">En línea - Responde en segundos</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.role === 'assistant' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {message.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`flex-1 ${message.role === 'user' ? 'flex justify-end' : ''}`}>
                    <div className={`inline-block max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === 'assistant'
                        ? 'bg-white border border-gray-200'
                        : 'bg-blue-600 text-white'
                    }`}>
                      <p className={`text-sm ${message.role === 'assistant' ? 'text-gray-900' : 'text-white'}`}>
                        {message.content}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock size={10} className={message.role === 'assistant' ? 'text-gray-400' : 'text-blue-200'} />
                        <span className={`text-xs ${message.role === 'assistant' ? 'text-gray-400' : 'text-blue-200'}`}>
                          {message.timestamp}
                        </span>
                      </div>
                    </div>
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mt-2 ml-1">
                        <button className="text-gray-400 hover:text-green-600 transition-colors">
                          <ThumbsUp size={14} />
                        </button>
                        <button className="text-gray-400 hover:text-red-600 transition-colors">
                          <ThumbsDown size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Questions */}
            <div className="border-t border-gray-200 p-3 bg-white">
              <p className="text-xs text-gray-500 mb-2">Preguntas frecuentes:</p>
              <div className="flex flex-wrap gap-2">
                {commonQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 p-4 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Escribe tu consulta..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Channels */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Canales Integrados</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Globe className="text-blue-600" size={20} />
                  <span className="text-sm font-medium text-gray-900">Web</span>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Activo</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Smartphone className="text-green-600" size={20} />
                  <span className="text-sm font-medium text-gray-900">App Móvil</span>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Activo</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <MessageCircle className="text-green-600" size={20} />
                  <span className="text-sm font-medium text-gray-900">WhatsApp</span>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Activo</span>
              </div>
            </div>
          </div>

          {/* Sample Conversations */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ejemplos de Conversación</h3>
            <div className="space-y-3">
              {sampleConversations.slice(0, 2).map((conv, index) => (
                <div key={index} className="text-sm border-l-2 border-blue-500 pl-3 py-1">
                  <p className="text-gray-600 mb-1">{conv.user}</p>
                  <p className="text-gray-900 font-medium">{conv.assistant.substring(0, 80)}...</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Volumen de Consultas por Horario</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={conversationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="queries" fill="#10b981" name="Consultas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución de Tipos de Consulta</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={queryTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {queryTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Implementación y Características</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Tecnología NLP</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• LLM personalizado con datos del banco</li>
              <li>• Comprensión de intenciones y entidades</li>
              <li>• Soporte multilenguaje</li>
              <li>• Aprendizaje continuo</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Integración</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• API REST con core bancario</li>
              <li>• Web, móvil, WhatsApp, Telegram</li>
              <li>• Escalamiento automático</li>
              <li>• Fallback a agente humano</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Seguridad</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Autenticación multi-factor</li>
              <li>• Encriptación end-to-end</li>
              <li>• Logs de auditoría completos</li>
              <li>• Compliance bancario total</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualAssistant;
