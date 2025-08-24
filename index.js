import React, { useState } from 'react';
import { LayoutDashboard, Users, Dumbbell, Soup, Plus, ChevronRight, X, Clock, Calendar, Bolt } from 'lucide-react';

// Main application component
export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [clients, setClients] = useState([
    { id: 1, name: 'Анна Иванова', email: 'anna.i@example.com' },
    { id: 2, name: 'Петр Сидоров', email: 'p.sidorov@example.com' },
    { id: 3, name: 'Елена Смирнова', email: 'e.smirnova@example.com' },
  ]);

  const navigation = [
    { name: 'Панель управления', icon: LayoutDashboard, page: 'dashboard' },
    { name: 'Клиенты', icon: Users, page: 'clients' },
    { name: 'Тренировки', icon: Dumbbell, page: 'workouts' },
    { name: 'Питание', icon: Soup, page: 'nutrition' },
  ];

  // Render the current page based on state
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage clients={clients} />;
      case 'clients':
        return <ClientsPage clients={clients} setClients={setClients} />;
      case 'workouts':
        return <WorkoutsPage />;
      case 'nutrition':
        return <NutritionPage />;
      default:
        return <DashboardPage clients={clients} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100 font-sans text-gray-800">
      {/* Sidebar for navigation */}
      <Sidebar navigation={navigation} currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Header />
        <div className="mt-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

// Header component for the main content area
const Header = () => (
  <header className="flex items-center justify-between pb-4 border-b border-gray-200">
    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Фитнес-платформа</h1>
    <div className="flex items-center space-x-2">
      <div className="bg-blue-200 text-blue-800 rounded-full h-10 w-10 flex items-center justify-center font-semibold">АИ</div>
    </div>
  </header>
);

// Sidebar component
const Sidebar = ({ navigation, currentPage, setCurrentPage }) => (
  <nav className="flex flex-col p-4 md:p-6 bg-white shadow-xl rounded-lg m-4 md:m-8 w-auto md:w-64 flex-shrink-0">
    <h2 className="text-xl font-bold text-gray-900 mb-6 hidden md:block">Меню</h2>
    <ul className="flex flex-row md:flex-col justify-around md:justify-start">
      {navigation.map((item) => (
        <li key={item.name} className="my-1">
          <button
            onClick={() => setCurrentPage(item.page)}
            className={`
              flex items-center w-full py-3 px-4 rounded-xl text-left
              transition-colors duration-200
              ${currentPage === item.page
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }
            `}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className="text-sm font-medium hidden md:inline">{item.name}</span>
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

// Dashboard page component
const DashboardPage = ({ clients }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Card: Total Clients */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-600">Всего клиентов</h3>
          <Users className="text-blue-500 h-8 w-8" />
        </div>
        <p className="mt-2 text-4xl font-bold text-gray-900">{clients.length}</p>
      </div>
      {/* Card: Upcoming Workouts */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-600">Предстоящие тренировки</h3>
          <Dumbbell className="text-green-500 h-8 w-8" />
        </div>
        <p className="mt-2 text-4xl font-bold text-gray-900">4</p>
      </div>
      {/* Card: Active Plans */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-600">Активных планов</h3>
          <Bolt className="text-purple-500 h-8 w-8" />
        </div>
        <p className="mt-2 text-4xl font-bold text-gray-900">7</p>
      </div>

      {/* Recently Added Clients Section */}
      <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-md border border-gray-200 mt-6">
        <h3 className="text-lg font-semibold mb-4">Недавно добавленные клиенты</h3>
        <ul className="divide-y divide-gray-200">
          {clients.slice(0, 3).map((client) => (
            <li key={client.id} className="py-3 flex items-center justify-between">
              <span className="font-medium text-gray-900">{client.name}</span>
              <span className="text-sm text-gray-500">{client.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Clients page component
const ClientsPage = ({ clients, setClients }) => {
  const [showModal, setShowModal] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');

  const handleAddClient = (e) => {
    e.preventDefault();
    if (newClientName && newClientEmail) {
      setClients([...clients, { id: Date.now(), name: newClientName, email: newClientEmail }]);
      setNewClientName('');
      setNewClientEmail('');
      setShowModal(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Список клиентов</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" /> Добавить клиента
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {clients.length > 0 ? (
            clients.map((client) => (
              <li key={client.id} className="p-4 hover:bg-gray-50 transition-colors duration-150">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">{client.name}</span>
                  <button className="text-sm text-blue-600 hover:underline">Подробнее <ChevronRight className="inline h-4 w-4 ml-1" /></button>
                </div>
                <p className="text-sm text-gray-500 mt-1">{client.email}</p>
              </li>
            ))
          ) : (
            <div className="p-6 text-center text-gray-500">
              <p>Пока нет клиентов. Добавьте первого!</p>
            </div>
          )}
        </ul>
      </div>

      {/* Add Client Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Добавить нового клиента</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddClient}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Имя</label>
                <input
                  type="text"
                  id="name"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200"
              >
                Сохранить
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Workouts page component
const WorkoutsPage = () => (
  <div>
    <h2 className="text-xl font-bold mb-4">Планы тренировок</h2>
    <p className="text-gray-600">Здесь вы будете создавать и управлять планами тренировок. Пока это просто заглушка.</p>
    <div className="mt-4 p-4 bg-white rounded-xl shadow-md border border-gray-200">
      <ul className="space-y-4">
        <li className="flex items-center space-x-3">
          <Dumbbell className="text-blue-500" />
          <span>План "Начальный" (3 тренировки в неделю)</span>
        </li>
        <li className="flex items-center space-x-3">
          <Dumbbell className="text-blue-500" />
          <span>План "Средний" (5 тренировок в неделю)</span>
        </li>
      </ul>
    </div>
  </div>
);

// Nutrition page component
const NutritionPage = () => (
  <div>
    <h2 className="text-xl font-bold mb-4">Планы питания</h2>
    <p className="text-gray-600">Здесь вы будете создавать и управлять планами питания. Пока это просто заглушка.</p>
    <div className="mt-4 p-4 bg-white rounded-xl shadow-md border border-gray-200">
      <ul className="space-y-4">
        <li className="flex items-center space-x-3">
          <Soup className="text-green-500" />
          <span>План "Сбалансированный рацион"</span>
        </li>
        <li className="flex items-center space-x-3">
          <Soup className="text-green-500" />
          <span>План "Кето-диета"</span>
        </li>
      </ul>
    </div>
  </div>
);
