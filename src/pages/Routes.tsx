import { useState, useMemo } from 'react';
import { Search, MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { hikingRoutes } from '../data/routes';

type Page = 'home' | 'routes' | 'guides' | 'contact' | 'route-detail';

interface RoutesProps {
  onNavigate: (page: Page, routeId?: string) => void;
}

const provinces = [
  '全部省份',
  '四川省',
  '云南省',
  '西藏自治区',
  '江西省',
  '陕西省',
  '新疆维吾尔自治区',
];

export function Routes({ onNavigate }: RoutesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('全部省份');
  const [distanceFilter, setDistanceFilter] = useState('全部距离');
  const [sortBy, setSortBy] = useState('popularity');

  const filteredRoutes = useMemo(() => {
    let filtered = [...hikingRoutes];

    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(route =>
        route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 省份过滤
    if (selectedProvince !== '全部省份') {
      filtered = filtered.filter(route => route.province === selectedProvince);
    }

    // 距离过滤
    if (distanceFilter === '0-30公里') {
      filtered = filtered.filter(route => route.distance <= 30);
    } else if (distanceFilter === '31-60公里') {
      filtered = filtered.filter(route => route.distance > 30 && route.distance <= 60);
    } else if (distanceFilter === '60公里以上') {
      filtered = filtered.filter(route => route.distance > 60);
    }

    // 排序
    if (sortBy === 'popularity') {
      filtered.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === 'distance-asc') {
      filtered.sort((a, b) => a.distance - b.distance);
    } else if (sortBy === 'distance-desc') {
      filtered.sort((a, b) => b.distance - a.distance);
    }

    return filtered;
  }, [searchQuery, selectedProvince, distanceFilter, sortBy]);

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
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="mb-4">探索徒步路线</h1>
          <p className="text-white/90">发现中国最美的徒步线路</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="搜索路线名称或关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedProvince} onValueChange={setSelectedProvince}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="选择省份" />
              </SelectTrigger>
              <SelectContent>
                {provinces.map((province) => (
                  <SelectItem key={province} value={province}>
                    {province}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={distanceFilter} onValueChange={setDistanceFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="距离筛选" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="全部距离">全部距离</SelectItem>
                <SelectItem value="0-30公里">0-30公里</SelectItem>
                <SelectItem value="31-60公里">31-60公里</SelectItem>
                <SelectItem value="60公里以上">60公里以上</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="排序方式" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">人气排序</SelectItem>
                <SelectItem value="distance-asc">距离从短到长</SelectItem>
                <SelectItem value="distance-desc">距离从长到短</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Routes List */}
      <div className="container mx-auto px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600">
            共找到 <span className="text-orange-600">{filteredRoutes.length}</span> 条路线
          </p>
        </div>

        <div className="space-y-6">
          {filteredRoutes.map((route) => (
            <div
              key={route.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden cursor-pointer"
              onClick={() => onNavigate('route-detail', route.id)}
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Image - 1/3 */}
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img
                    src={route.image}
                    alt={route.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content - 2/3 */}
                <div className="md:w-2/3 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="mb-2">{route.name}</h3>
                        <div className="flex items-center gap-4 text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {route.province}
                          </span>
                          <span>{route.distance}公里</span>
                          <span>{route.duration}</span>
                          <Badge className={getDifficultyColor(route.difficulty)}>
                            {route.difficulty}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-orange-600">
                        <TrendingUp className="w-5 h-5" />
                        <span>人气 {route.popularity}</span>
                      </div>
                    </div>

                    {route.weatherWarning && (
                      <Alert className="mb-3 border-orange-200 bg-orange-50">
                        <AlertTriangle className="h-4 w-4 text-orange-600" />
                        <AlertDescription className="text-orange-800">
                          {route.weatherWarning}
                        </AlertDescription>
                      </Alert>
                    )}

                    <p className="text-gray-700 mb-4 line-clamp-2">{route.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {route.highlights.map((highlight, index) => (
                        <Badge key={index} variant="outline" className="bg-gray-50">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex gap-4 text-gray-600">
                      <span>最佳季节：{route.bestSeason}</span>
                      <span>海拔：{route.elevation}米</span>
                    </div>
                    <Button variant="outline" className="text-orange-600 border-orange-600 hover:bg-orange-50">
                      查看详情 →
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
