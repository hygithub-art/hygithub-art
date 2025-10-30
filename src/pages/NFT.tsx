import { useNavigate } from 'react-router-dom';
import nft1Img from '../assets/images/塾苑喜乐NFT.jpg';
import nft2Img from '../assets/images/塾苑嗨盼达NFT.jpg';

const NFT = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-teal-900 to-cyan-900">
      <div className="max-w-6xl mx-auto p-8 animate-fade-in">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold text-white mb-4 text-shadow">
            NFT 收藏
          </h1>
          <p className="text-xl text-cyan-200">
            珍稀的数字藏品
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="relative rounded-2xl overflow-hidden card-shadow animate-float">
            <img 
              src={nft1Img} 
              alt="塾苑喜乐NFT" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white">喜乐 NFT</h3>
              <p className="text-cyan-200">限量收藏</p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden card-shadow animate-float" style={{ animationDelay: '0.2s' }}>
            <img 
              src={nft2Img} 
              alt="塾苑嗨盼达NFT" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white">嗨盼达 NFT</h3>
              <p className="text-cyan-200">稀有珍品</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/cards')}
            className="px-8 py-3 bg-gray-700 text-white text-lg font-semibold rounded-full hover:bg-gray-600 transform hover:scale-105 transition-all duration-300"
          >
            ← 返回
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-lg font-semibold rounded-full hover:from-cyan-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
};

export default NFT;
