import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero_background.png"
                    alt="Bat Guano Fertilizer"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    ปุ๋ยอินทรีย์<span className="text-secondary-light">มูลค้างคาวแท้ 100%</span><br />
                    ธาตุฟอสฟอรัสสูง
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
                    เพิ่มผลผลิต บำรุงต้น เร่งดอก เร่งผล สำหรับสวนผลไม้ของคุณ
                    <br />
                    โดยเฉพาะ ทุเรียน ลิ้นจี่ กล้วยหอม ลำไย มะม่วง
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="#contact"
                        className="bg-accent hover:bg-accent-hover text-white font-bold py-3 px-8 rounded-full text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                    >
                        สั่งซื้อตอนนี้ <ArrowRight size={20} />
                    </a>
                    <a
                        href="#products"
                        className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg transition-all flex items-center justify-center"
                    >
                        ดูราคาและสินค้า
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
