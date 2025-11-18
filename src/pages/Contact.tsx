import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';

export function Contact() {
  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="mb-4">联系我们</h1>
          <p className="text-white/90">我们随时为您提供帮助和支持</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <h2 className="mb-6">发送消息</h2>
            <form className="space-y-6">
              <div>
                <label className="block mb-2 text-gray-700">姓名</label>
                <Input placeholder="请输入您的姓名" />
              </div>
              <div>
                <label className="block mb-2 text-gray-700">邮箱</label>
                <Input type="email" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block mb-2 text-gray-700">电话</label>
                <Input type="tel" placeholder="请输入您的电话" />
              </div>
              <div>
                <label className="block mb-2 text-gray-700">咨询类型</label>
                <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>路线咨询</option>
                  <option>装备建议</option>
                  <option>团队预约</option>
                  <option>合作洽谈</option>
                  <option>其他</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 text-gray-700">留言内容</label>
                <Textarea
                  placeholder="请输入您想咨询的内容..."
                  rows={6}
                />
              </div>
              <Button className="w-full bg-orange-600 hover:bg-orange-700">
                <Send className="w-4 h-4 mr-2" />
                发送消息
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h2 className="mb-6">联系方式</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">电话咨询</h3>
                    <p className="text-gray-600">400-123-4567</p>
                    <p className="text-gray-600">周一至周日 9:00-21:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">邮箱</h3>
                    <p className="text-gray-600">info@hiking-travel.com</p>
                    <p className="text-gray-600">support@hiking-travel.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">办公地址</h3>
                    <p className="text-gray-600">四川省成都市武侯区</p>
                    <p className="text-gray-600">天府大道中段1366号</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <MessageCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">在线客服</h3>
                    <p className="text-gray-600">微信：HikingTravel2024</p>
                    <p className="text-gray-600">QQ：123456789</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-lg p-8 border border-orange-100">
              <h2 className="mb-6 text-orange-900">常见问题</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-orange-800">如何选择适合自己的徒步路线？</h3>
                  <p className="text-orange-700">
                    建议根据自己的体能状况、徒步经验和时间安排选择。新手可以从难度较低的路线开始。
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-orange-800">需要提前多久预约徒步团？</h3>
                  <p className="text-orange-700">
                    建议至少提前7天预约，热门路线和旺季建议提前15-30天。
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-orange-800">是否提供装备租赁服务？</h3>
                  <p className="text-orange-700">
                    是的，我们提供专业的户外装备租赁服务，包括登山包、睡袋、帐篷等。
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h2 className="mb-6">关注我们</h2>
              <div className="grid grid-cols-3 gap-4">
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="mb-2">📱</div>
                    <div>微信公众号</div>
                  </div>
                </button>
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="mb-2">📷</div>
                    <div>小红书</div>
                  </div>
                </button>
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <div className="mb-2">🎬</div>
                    <div>抖音</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
