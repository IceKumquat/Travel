import { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, TrendingUp, Mountain, Clock, AlertTriangle, MessageSquare, Upload, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Textarea } from '../components/ui/textarea';
import { hikingRoutes } from '../data/routes';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type Page = 'home' | 'routes' | 'guides' | 'contact' | 'route-detail';

interface RouteDetailProps {
  routeId: string | null;
  onNavigate: (page: Page) => void;
}

// 模拟用户评论数据
const mockComments = [
  {
    id: '1',
    userName: '徒步爱好者',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    rating: 5,
    date: '2024-11-10',
    content: '这条线路真的太美了！沿途风景壮观，难度适中，非常适合有一定经验的徒步者。建议准备充足的食物和水。',
    images: ['https://images.unsplash.com/photo-1603475429038-44361bcde123?w=400'],
  },
  {
    id: '2',
    userName: '山野行者',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    rating: 4,
    date: '2024-11-05',
    content: '风景确实不错，但天气变化很快，一定要做好防雨准备。我们去的时候遇到了突然的降雨，幸好装备齐全。',
    images: [],
  },
  {
    id: '3',
    userName: '自然摄影师',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    date: '2024-10-28',
    content: '摄影爱好者的天堂！日出日落都非常壮观，建议带上三脚架。高山草甸在秋天特别美。',
    images: ['https://images.unsplash.com/photo-1721817937065-07ef314a1f75?w=400', 'https://images.unsplash.com/photo-1667899984179-cdd91b51b4c4?w=400'],
  },
];

export function RouteDetail({ routeId, onNavigate }: RouteDetailProps) {
  const [comment, setComment] = useState('');
  const route = hikingRoutes.find(r => r.id === routeId);

  if (!route) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">路线未找到</p>
          <Button onClick={() => onNavigate('routes')}>返回路线列表</Button>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单':
        return 'bg-green-100 text-green-800';
      case '中等':
        return 'bg-yellow-100 text-yellow-800';
      case '困难':
        return 'bg-orange-100 text-orange-800';
      case '极难':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={route.image}
          alt={route.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="ghost"
          className="absolute top-6 left-6 z-20 text-white hover:bg-white/20"
          onClick={() => onNavigate('routes')}
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          返回
        </Button>
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 to-transparent p-8">
          <div className="container mx-auto">
            <h1 className="text-white mb-4">{route.name}</h1>
            <div className="flex flex-wrap gap-4 text-white">
              <Badge className={getDifficultyColor(route.difficulty)}>
                {route.difficulty}
              </Badge>
              <span className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                人气 {route.popularity}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weather Warning */}
            {route.weatherWarning && (
              <Alert className="border-orange-200 bg-orange-50">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <AlertDescription className="text-orange-800 ml-2">
                  <strong>天气预警：</strong>{route.weatherWarning}
                </AlertDescription>
              </Alert>
            )}

            {/* Route Info */}
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h2 className="mb-6">路线介绍</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{route.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <MapPin className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-gray-500 mb-1">距离</div>
                  <div>{route.distance}公里</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-gray-500 mb-1">时长</div>
                  <div>{route.duration}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Mountain className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-gray-500 mb-1">海拔</div>
                  <div>{route.elevation}米</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-gray-500 mb-1">最佳季节</div>
                  <div>{route.bestSeason}</div>
                </div>
              </div>

              <div>
                <h3 className="mb-3">路线亮点</h3>
                <div className="flex flex-wrap gap-2">
                  {route.highlights.map((highlight, index) => (
                    <Badge key={index} variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs for Details */}
            <Tabs defaultValue="comments" className="bg-white rounded-lg shadow-sm">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
                <TabsTrigger value="comments" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-orange-600">
                  用户评论
                </TabsTrigger>
                <TabsTrigger value="weather" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-orange-600">
                  天气信息
                </TabsTrigger>
                <TabsTrigger value="equipment" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-orange-600">
                  装备建议
                </TabsTrigger>
              </TabsList>

              <TabsContent value="comments" className="p-6">
                <div className="space-y-6">
                  {/* Comment Form */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="mb-4">发表评论</h3>
                    <Textarea
                      placeholder="分享您的徒步经历和建议..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="mb-3"
                      rows={4}
                    />
                    <div className="flex justify-between items-center">
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        上传图片
                      </Button>
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        发表评论
                      </Button>
                    </div>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-6">
                    {mockComments.map((comment) => (
                      <div key={comment.id} className="border-b pb-6 last:border-b-0">
                        <div className="flex gap-4">
                          <img
                            src={comment.avatar}
                            alt={comment.userName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <div className="mb-1">{comment.userName}</div>
                                <div className="flex items-center gap-3 text-gray-500">
                                  <div className="flex">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`w-4 h-4 ${
                                          i < comment.rating
                                            ? 'fill-yellow-400 text-yellow-400'
                                            : 'text-gray-300'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <span>{comment.date}</span>
                                </div>
                              </div>
                            </div>
                            <p className="text-gray-700 mb-3">{comment.content}</p>
                            {comment.images.length > 0 && (
                              <div className="flex gap-2">
                                {comment.images.map((img, index) => (
                                  <ImageWithFallback
                                    key={index}
                                    src={img}
                                    alt="用户图片"
                                    className="w-32 h-32 object-cover rounded-lg"
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="weather" className="p-6">
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      天气API功能将在配置后启用。请在本地配置天气API密钥以获取实时天气数据。
                    </AlertDescription>
                  </Alert>
                  <p className="text-gray-600">
                    该区域天气变化较快，建议出发前查看最新天气预报。高海拔地区早晚温差大，请做好保暖准备。
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="equipment" className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-3">必备装备</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 登山鞋（防水透气）</li>
                      <li>• 登山杖</li>
                      <li>• 冲锋衣裤</li>
                      <li>• 保暖衣物</li>
                      <li>• 睡袋（根据季节选择温标）</li>
                      <li>• 头灯及备用电池</li>
                      <li>• 急救包</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-3">建议装备</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 防晒用品（帽子、墨镜、防晒霜）</li>
                      <li>• 相机或手机防水套</li>
                      <li>• 水袋或保温杯</li>
                      <li>• 能量食品</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h3 className="mb-4">预约徒步团</h3>
              <p className="text-gray-600 mb-4">
                专业向导带队，安全有保障
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">团队价格</span>
                  <span className="text-orange-600">¥2,800/人</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">独立成团</span>
                  <span className="text-orange-600">¥3,500/人</span>
                </div>
              </div>
              <Button className="w-full bg-orange-600 hover:bg-orange-700 mb-3">
                预约徒步团
              </Button>
              <Button variant="outline" className="w-full">
                自助徒步规划
              </Button>
            </div>

            {/* Tips Card */}
            <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
              <h3 className="mb-4 text-orange-900">重要提示</h3>
              <ul className="space-y-2 text-orange-800">
                <li>• 提前进行体能训练</li>
                <li>• 购买户外保险</li>
                <li>• 了解高原反应应对方法</li>
                <li>• 遵守当地环保规定</li>
                <li>• 结伴而行，不要独自徒步</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
