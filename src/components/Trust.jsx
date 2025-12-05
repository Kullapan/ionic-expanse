import React from 'react';
import { Award, CheckCircle, ThumbsUp } from 'lucide-react';

const Trust = () => {
    return (
        <section className="py-20 bg-gradient-to-br from-primary-dark to-primary text-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">มั่นใจในคุณภาพของเรา</h2>
                    <p className="text-primary-light text-lg max-w-2xl mx-auto">
                        เราใส่ใจทุกขั้นตอนการผลิต เพื่อส่งมอบสิ่งที่ดีที่สุดให้กับเกษตรกรไทย
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-center group">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Award size={40} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">ของแท้ 100%</h3>
                        <p className="text-gray-100 leading-relaxed">
                            รับประกันมูลค้างคาวแท้จากธรรมชาติ ไม่ผสมดิน ไม่ปลอมปน ตรวจสอบได้ทุกกระสอบ
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-center group">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <CheckCircle size={40} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">คุณภาพเกรด A</h3>
                        <p className="text-gray-100 leading-relaxed">
                            ผ่านการคัดสรรอย่างดี เนื้อละเอียด แห้งสนิท พร้อมใช้งานทันที ไม่ต้องหมักเพิ่ม
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-center group">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <ThumbsUp size={40} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">เกษตรกรไว้วางใจ</h3>
                        <p className="text-gray-100 leading-relaxed">
                            ใช้แล้วเห็นผลจริง พืชงาม ผลผลิตดี ลูกค้าเก่ากลับมาซื้อซ้ำกว่า 90%
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trust;
