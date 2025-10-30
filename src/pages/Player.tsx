import { useNavigate } from 'react-router-dom';
import playerImg from '../assets/images/塾苑玩家.jpg';

const Player = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-900 via-red-900 to-orange-900">
      <div className="max-w-5xl mx-auto p-8 animate-fade-in">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold text-white mb-4 text-shadow">
            玩家角色
          </h1>
          <p className="text-xl text-orange-200">
            选择您的游戏角色
          </p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden card-shadow mb-8 animate-float">
          <img 
            src={playerImg} 
            alt="塾苑玩家" 
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/scene')}
            className="px-8 py-3 bg-gray-700 text-white text-lg font-semibold rounded-full hover:bg-gray-600 transform hover:scale-105 transition-all duration-300"
          >
            ← 返回
          </button>
          <button
            onClick={() => navigate('/cards')}
            className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white text-lg font-semibold rounded-full hover:from-orange-700 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            继续 →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;
