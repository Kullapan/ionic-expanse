import React from 'react';
import { Sprout, Leaf, ShieldCheck, Zap, Droplets, Sun, Flower, TreeDeciduous, Shovel, Timer } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <ShieldCheck size={40} />,
            title: "แท้ 100%",
            description: "มูลค้างคาวแท้จากถ้ำธรรมชาติ ไม่ผสมดิน"
        },
        {
            icon: <Zap size={40} />,
            title: "ฟอสฟอรัสสูง",
            description: "ช่วยในการเร่งดอก และบำรุงผลผลิตให้สมบูรณ์"
        },
        {
            icon: <Leaf size={40} />,
            title: "ธาตุอาหารครบ",
            description: "มีทั้งธาตุอาหารหลัก รอง และเสริม ครบถ้วน"
        },
        {
            icon: <Sprout size={40} />,
            title: "ปรับปรุงดิน",
            description: "ช่วยให้ดินร่วนซุย ระบายน้ำและอากาศได้ดี"
        },
        {
            icon: <Droplets size={40} />,
            title: "อุ้มน้ำได้ดี",
            description: "ช่วยให้ดินเก็บความชื้นได้นานขึ้น พืชทนแล้ง"
        },
        {
            icon: <Sun size={40} />,
            title: "ปลอดภัย",
            description: "เป็นอินทรีย์วัตถุธรรมชาติ ปลอดภัยต่อผู้ใช้และสิ่งแวดล้อม"
        }
    ];

    const usageMethods = [
        {
            image: "/usage_hole_support.png",
            text: "รองก้นหลุมก่อนปลูก"
        },
        {
            image: "/usage_sprinkle_canopy.png",
            text: "โรยรอบทรงพุ่มแล้วพรวนดินกลบ"
        },
        {
            image: "/usage_mix_soil.png",
            text: "ผสมดินปลูกในอัตราส่วน 1:10"
        },
        {
            image: "/usage_apply_regularly.png",
            text: "ใส่บำรุงทุกๆ 15-30 วัน"
        },
        {
            image: "/usage_water_plant.png",
            text: "รดน้ำตามทันทีหลังใส่ปุ๋ย"
        }
    ];

    return (
        <section id="about" className="py-20 bg-neutral-100">
            <div className="container mx-auto px-4">
                {/* Features Grid */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">ทำไมต้องมูลค้างคาวของเรา?</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        คัดสรรคุณภาพจากถ้ำธรรมชาติ เพื่อเกษตรกรไทย ได้ผลผลิตที่คุ้มค่า
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center group">
                            <div className="text-primary mb-4 p-4 bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>

                {/* Usage Methods */}
                <div id="usage" className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-primary mb-4">วิธีการใช้มูลค้างคาว</h2>
                        <p className="text-gray-600">ใช้ง่าย ได้ผลไว เหมาะกับพืชทุกชนิด</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        {usageMethods.map((method, index) => (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4 shadow-md border-4 border-white group-hover:border-secondary transition-all">
                                    <img
                                        src={method.image}
                                        alt={method.text}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <p className="font-medium text-gray-800">{method.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
