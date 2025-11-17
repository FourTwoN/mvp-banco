import { FileText, Upload, CheckCircle, Clock, AlertCircle, FileCheck, User } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DocumentProcessing = () => {
  const processingData = [
    { type: 'DNI', count: 1234, time: '0.8s' },
    { type: 'Recibos Sueldo', count: 892, time: '1.2s' },
    { type: 'CUIL/CUIT', count: 756, time: '0.5s' },
    { type: 'Constancias', count: 543, time: '1.5s' },
    { type: 'Contratos', count: 321, time: '2.3s' },
  ];

  const accuracyData = [
    { month: 'Ene', accuracy: 98.2 },
    { month: 'Feb', accuracy: 98.5 },
    { month: 'Mar', accuracy: 98.9 },
    { month: 'Abr', accuracy: 99.1 },
    { month: 'May', accuracy: 99.2 },
    { month: 'Jun', accuracy: 99.2 },
  ];

  const metrics = [
    { label: 'Docs Procesados/Mes', value: '2.3M', icon: FileText, color: 'blue' },
    { label: 'Tiempo Promedio', value: '1.2 seg', icon: Clock, color: 'green' },
    { label: 'Precisión', value: '99.2%', icon: CheckCircle, color: 'purple' },
    { label: 'Ahorro de Tiempo', value: '82%', icon: FileCheck, color: 'orange' },
  ];

  const sampleDocuments = [
    {
      id: 'DOC-2024-8392',
      type: 'DNI',
      customer: 'María González',
      status: 'completed',
      extractedData: {
        nombre: 'María Laura González',
        dni: '35.678.234',
        fechaNacimiento: '15/03/1990',
        domicilio: 'Av. Corrientes 1234, CABA',
      },
      processingTime: '0.8s',
      confidence: 99.8,
    },
    {
      id: 'DOC-2024-8391',
      type: 'Recibo de Sueldo',
      customer: 'Juan Pérez',
      status: 'completed',
      extractedData: {
        empleado: 'Juan Alberto Pérez',
        cuil: '20-32456789-1',
        sueldoBruto: '$450,000',
        sueldoNeto: '$337,500',
        periodo: 'Mayo 2024',
      },
      processingTime: '1.1s',
      confidence: 98.5,
    },
    {
      id: 'DOC-2024-8390',
      type: 'Constancia de CUIL',
      customer: 'Ana Martínez',
      status: 'processing',
      extractedData: null,
      processingTime: '-',
      confidence: null,
    },
    {
      id: 'DOC-2024-8389',
      type: 'Contrato de Trabajo',
      customer: 'Carlos Rodríguez',
      status: 'review',
      extractedData: {
        empleado: 'Carlos Rodríguez',
        empleador: 'Empresa SA',
        cargo: 'Gerente de Ventas',
        fechaInicio: '01/01/2024',
        salario: '$500,000',
      },
      processingTime: '2.3s',
      confidence: 94.2,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'processing':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'review':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'error':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'processing':
        return 'Procesando';
      case 'review':
        return 'Requiere Revisión';
      case 'error':
        return 'Error';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} />;
      case 'processing':
        return <Clock size={16} />;
      case 'review':
        return <AlertCircle size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <FileText className="text-orange-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Procesamiento Inteligente de Documentos</h1>
        </div>
        <p className="text-gray-600">
          OCR + NLP para extracción y validación automática de información de documentos bancarios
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

      {/* Upload Demo */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Demo: Cargar Documento</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-orange-400 transition-colors cursor-pointer bg-gray-50">
          <Upload className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-lg font-medium text-gray-700 mb-2">Arrastra un documento o haz clic para cargar</p>
          <p className="text-sm text-gray-500 mb-4">Soporta: PDF, JPG, PNG (máx. 10MB)</p>
          <button className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
            Seleccionar Archivo
          </button>
        </div>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Nota:</strong> Esta es una demostración. En producción, el sistema procesa automáticamente
            documentos de múltiples fuentes: carga web, email, escaneo móvil, etc.
          </p>
        </div>
      </div>

      {/* Processing Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Documentos Procesados por Tipo</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={processingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" name="Cantidad" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Evolución de Precisión</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[95, 100]} />
              <Tooltip />
              <Bar dataKey="accuracy" fill="#10b981" name="Precisión %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Documents */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Documentos Procesados Recientemente</h3>
          <p className="text-sm text-gray-600 mt-1">Extracción automática de datos con validación</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Confianza</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiempo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sampleDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{doc.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{doc.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-900">{doc.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(doc.status)}`}>
                      {getStatusIcon(doc.status)}
                      {getStatusText(doc.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {doc.confidence ? (
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              doc.confidence >= 98 ? 'bg-green-500' : doc.confidence >= 95 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${doc.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{doc.confidence}%</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{doc.processingTime}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Extracted Data Example */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ejemplo: Datos Extraídos de DNI</h3>
          <div className="space-y-3">
            {Object.entries(sampleDocuments[0].extractedData || {}).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="text-sm font-medium text-gray-900">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
            <CheckCircle size={16} />
            <span>Validación cruzada con RENAPER exitosa</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Casos de Uso</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Onboarding Digital</h4>
              <p className="text-sm text-gray-700">Reducción de 5 días a 1 día en apertura de cuentas</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">KYC/AML</h4>
              <p className="text-sm text-gray-700">Validación automática de identidad y documentación</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Préstamos</h4>
              <p className="text-sm text-gray-700">Análisis automático de recibos de sueldo y constancias</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-1">Archivo Digital</h4>
              <p className="text-sm text-gray-700">Indexación inteligente y búsqueda semántica</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Info */}
      <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Tecnología y Capacidades</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">OCR Avanzado</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Reconocimiento de texto impreso y manuscrito</li>
              <li>• Soporte para documentos escaneados y fotos</li>
              <li>• Corrección automática de perspectiva</li>
              <li>• Procesamiento de documentos estructurados</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">NLP y Validación</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Extracción de entidades (nombres, fechas, etc.)</li>
              <li>• Validación cruzada con bases oficiales</li>
              <li>• Detección de inconsistencias</li>
              <li>• Clasificación automática de documentos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Integración</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Azure Form Recognizer / AWS Textract</li>
              <li>• Tesseract OCR personalizado</li>
              <li>• API REST y webhooks</li>
              <li>• Integración con RPA y workflows</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentProcessing;
