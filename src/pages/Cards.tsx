import { useNavigate } from 'react-router-dom';
import cardsImg from '../assets/images/塾苑卡牌.jpg';

const Cards = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-900 via-yellow-900 to-green-900">
      <div className="max-w-5xl mx-auto p-8 animate-fade-in">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold text-white mb-4 text-shadow">
            游戏卡牌
          </h1>
          <p className="text-xl text-yellow-200">
            收集强大的卡牌
          </p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden card-shadow mb-8 animate-float">
          <img 
            src={cardsImg} 
            alt="塾苑卡牌" 
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/player')}
            className="px-8 py-3 bg-gray-700 text-white text-lg font-semibold rounded-full hover:bg-gray-600 transform hover:scale-105 transition-all duration-300"
          >
            ← 返回
          </button>
          <button
            onClick={() => navigate('/nft')}
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-semibold rounded-full hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            继续 →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
