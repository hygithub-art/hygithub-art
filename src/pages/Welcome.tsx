import { useNavigate } from 'react-router-dom';
import welcomeImg from '../assets/images/塾苑欢迎.jpg';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-4xl mx-auto w-full animate-fade-in">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-shadow">
            欢迎来到塾苑
          </h1>
          <p className="text-xl md:text-2xl text-blue-200">
            开启您的游戏之旅
          </p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden card-shadow animate-float mb-8">
          <img 
            src={welcomeImg} 
            alt="塾苑欢迎" 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* 按钮放在图片外部，确保可见 */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate('/scene')}
            className="px-12 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl z-10"
          >
            🎮 进入游戏
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
