import { Search, BookOpen, Compass, Heart, TrendingUp } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const guideCategories = [
  { name: '新手入门', icon: BookOpen, color: 'bg-blue-500' },
  { name: '装备指南', icon: Compass, color: 'bg-green-500' },
  { name: '安全知识', icon: Heart, color: 'bg-red-500' },
  { name: '热门攻略', icon: TrendingUp, color: 'bg-orange-500' },
];

const featuredGuides = [
  {
    id: '1',
    title: '徒步新手完全指南：从零开始的徒步之旅',
    category: '新手入门',
    author: '山野向导',
    date: '2024-11-15',
    views: 15234,
    image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800',
    excerpt: '想要开始徒步但不知道从何入手？本文将为您详细介绍徒步的基础知识，包括体能准备、装备选择、路线规划等，帮助您安全顺利地开启徒步之旅。',
  },
  {
    id: '2',
    title: '高海拔徒步装备清单：如何选择合适的装备',
    category: '装备指南',
    author: '户外专家',
    date: '2024-11-12',
    views: 12456,
    image: 'https://images.unsplash.com/photo-1721817937065-07ef314a1f75?w=800',
    excerpt: '高海拔徒步对装备要求较高，本文将详细介绍登山鞋、冲锋衣、睡袋等关键装备的选择标准，以及如何根据不同季节和路线调整装备配置。',
  },
  {
    id: '3',
    title: '野外急救与安全防护：每个徒步者都应该知道的知识',
    category: '安全知识',
    author: '医疗顾问',
    date: '2024-11-10',
    views: 18921,
    image: 'https://images.unsplash.com/photo-1563141415-2ae640ce9c5f?w=800',
    excerpt: '在野外徒步时可能会遇到各种意外情况。本文介绍了常见的野外急救方法、高原反应应对、天气突变应对等重要安全知识。',
  },
  {
    id: '4',
    title: '四川徒步路线推荐：川西高原最美徒步线路',
    category: '热门攻略',
    author: '旅行达人',
    date: '2024-11-08',
    views: 21543,
    image: 'https://images.unsplash.com/photo-1667899984179-cdd91b51b4c4?w=800',
    excerpt: '川西高原拥有众多世界级的徒步路线。本文精选了10条最美徒步线路，包括详细的行程安排、费用预算、注意事项等实用信息。',
  },
  {
    id: '5',
    title: '徒步摄影技巧：如何在户外拍出大片',
    category: '热门攻略',
    author: '摄影师',
    date: '2024-11-05',
    views: 9876,
    image: 'https://images.unsplash.com/photo-1601784396405-764567ba989f?w=800',
    excerpt: '徒步途中如何拍出震撼人心的照片？本文分享了户外摄影的构图技巧、光线运用、设备选择等实用经验。',
  },
  {
    id: '6',
    title: '冬季徒步指南：雪地徒步的准备与注意事项',
    category: '新手入门',
    author: '冬季徒步专家',
    date: '2024-11-01',
    views: 11234,
    image: 'https://images.unsplash.com/photo-1736462574975-9598e81f505b?w=800',
    excerpt: '冬季徒步有其独特的魅力，但也面临更多挑战。本文详细介绍了冬季徒步的装备准备、路线选择、安全注意事项等。',
  },
];

export function Guides() {
  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="mb-4">徒步攻略</h1>
          <p className="text-white/90">经验分享，知识积累，让每一次出行都更安全</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-6 py-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="搜索攻略、技巧、装备..."
              className="pl-12"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {guideCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="bg-white rounded-lg p-6 text-center cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3>{category.name}</h3>
              </div>
            );
          })}
        </div>

        {/* Featured Guide */}
        <div className="mb-12">
          <h2 className="mb-6">精选攻略</h2>
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="h-80 md:h-auto">
                <ImageWithFallback
                  src={featuredGuides[0].image}
                  alt={featuredGuides[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-3 bg-blue-100 text-blue-800">
                  {featuredGuides[0].category}
                </Badge>
                <h2 className="mb-4">{featuredGuides[0].title}</h2>
                <p className="text-gray-700 mb-6">{featuredGuides[0].excerpt}</p>
                <div className="flex items-center gap-4 text-gray-500">
                  <span>{featuredGuides[0].author}</span>
                  <span>•</span>
                  <span>{featuredGuides[0].date}</span>
                  <span>•</span>
                  <span>{featuredGuides[0].views.toLocaleString()} 阅读</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guides Grid */}
        <div>
          <h2 className="mb-6">最新攻略</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGuides.slice(1).map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <Badge className="mb-3 bg-gray-100 text-gray-800">
                    {guide.category}
                  </Badge>
                  <h3 className="mb-3 line-clamp-2">{guide.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{guide.excerpt}</p>
                  <div className="flex items-center justify-between text-gray-500 pt-4 border-t">
                    <span>{guide.author}</span>
                    <span>{guide.views.toLocaleString()} 阅读</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg p-8 text-white">
          <h2 className="mb-4">分享您的经验</h2>
          <p className="mb-6 text-white/90">
            您有精彩的徒步经历想要分享吗？加入我们的创作者社区，与更多徒步爱好者交流经验，帮助他人开启美好的徒步之旅。
          </p>
          <button className="bg-white text-orange-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            成为作者
          </button>
        </div>
      </div>
    </div>
  );
}
