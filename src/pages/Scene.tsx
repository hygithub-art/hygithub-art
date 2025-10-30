import { useNavigate } from 'react-router-dom';
import sceneImg from '../assets/images/塾苑场景.jpg';

const Scene = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-5xl mx-auto p-8 animate-fade-in">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold text-white mb-4 text-shadow">
            游戏场景
          </h1>
          <p className="text-xl text-purple-200">
            探索塾苑的奇幻世界
          </p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden card-shadow mb-8 animate-float">
          <img 
            src={sceneImg} 
            alt="塾苑场景" 
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-gray-700 text-white text-lg font-semibold rounded-full hover:bg-gray-600 transform hover:scale-105 transition-all duration-300"
          >
            ← 返回
          </button>
          <button
            onClick={() => navigate('/player')}
            className="px-8 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white text-lg font-semibold rounded-full hover:from-pink-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            继续 →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Scene;
