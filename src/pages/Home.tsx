import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Button } from '../components/ui/button';
import img1 from 'figma:asset/d756f8c408c67a0dd569cf839ae3e21290b4ad0b.png';
import img2 from 'figma:asset/1ac1e962772478210e2f1fa97061309147fee491.png';
import img3 from 'figma:asset/4a4cc0a97f985a7b864c7e7139b355a269098c71.png';

type Page = 'home' | 'routes' | 'guides' | 'contact' | 'route-detail';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const carouselData = [
  {
    id: 1,
    image: img1,
    title: '探索山野秘境 发现纯粹自我',
    subtitle: '背着背包的路上，听过许多故事，见过旅行风景\n流转的时光，都散为名画中的点缀，不畏不惧都是好风景',
    buttonPosition: 'justify-center',
  },
  {
    id: 2,
    image: img2,
    title: '徒步天地间 感受自然魅力',
    subtitle: '山川湖海，星辰大地，用脚步丈量世界的广阔\n在每一次呼吸中，感受生命最本真的力量',
    buttonPosition: 'justify-start',
  },
  {
    id: 3,
    image: img3,
    title: '行走的意义 在路上寻找答案',
    subtitle: '远方不只是风景，更是内心的回归\n每一步都是新的开始，每一程都值得铭记',
    buttonPosition: 'justify-end',
  },
];

export function Home({ onNavigate }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselData.length) % carouselData.length);
  };

  return (
    <div>
      {/* Hero Carousel */}
      <div className="relative h-screen w-screen overflow-hidden">
        {carouselData.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center text-white max-w-5xl px-6">
                <h1 className="mb-8 text-6xl md:text-7xl tracking-wider" style={{ textShadow: '2px 4px 8px rgba(0,0,0,0.3)' }}>
                  {slide.title}
                </h1>
                <p className="mb-12 text-xl md:text-2xl whitespace-pre-line leading-relaxed" style={{ textShadow: '1px 2px 4px rgba(0,0,0,0.3)' }}>
                  {slide.subtitle}
                </p>
                <div className={`flex gap-6 ${slide.buttonPosition}`}>
                  <Button 
                    variant="outline" 
                    className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/80 hover:bg-white hover:text-gray-900 px-8 py-6 transition-all duration-300"
                    onClick={() => onNavigate('routes')}
                  >
                    查看更多 →
                  </Button>
                  <Button 
                    variant="outline" 
                    className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/80 hover:bg-white hover:text-gray-900 px-8 py-6 transition-all duration-300"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    查看视频
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-30 text-white hover:bg-white/20 p-4 rounded-full transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-30 text-white hover:bg-white/20 p-4 rounded-full transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {carouselData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide
                  ? 'w-12 h-2 bg-white'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/75'
              } rounded-full`}
            />
          ))}
        </div>
      </div>

      {/* Featured Routes Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="mb-4">热门路线推荐</h2>
          <p className="text-gray-600">精选最受欢迎的徒步路线</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: '四姑娘山穿越',
              province: '四川省',
              distance: '52公里',
              image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMHRyYWlsfGVufDF8fHx8MTc2MzMzNzU4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
            },
            {
              title: '稻城亚丁环线',
              province: '四川省',
              distance: '68公里',
              image: 'https://images.unsplash.com/photo-1721817937065-07ef314a1f75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluYSUyMG1vdW50YWluJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2MzQ0OTkyOXww&ixlib=rb-4.1.0&q=80&w=1080',
            },
            {
              title: '武功山穿越',
              province: '江西省',
              distance: '35公里',
              image: 'https://images.unsplash.com/photo-1563141415-2ae640ce9c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBwYXRoJTIwZm9yZXN0fGVufDF8fHx8MTc2MzQwOTQ3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
            },
          ].map((route, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              onClick={() => onNavigate('routes')}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={route.image}
                  alt={route.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="mb-2">{route.title}</h3>
                  <p className="opacity-90">景点地址：{route.province} · 开放时间：全天</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}