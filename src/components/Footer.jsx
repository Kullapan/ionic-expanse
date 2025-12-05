import React from 'react';
import { Phone, MapPin, Facebook, LineChart } from 'lucide-react'; // Note: LineChart as placeholder for Line icon if not available

const Footer = () => {
    return (
        <footer id="contact" className="bg-neutral-800 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">

                    {/* Contact Info - Centered */}
                    <div className="md:col-span-2 flex flex-col items-center">
                        <h2 className="text-3xl font-bold text-secondary mb-8 text-center">ติดต่อสอบถาม / สั่งซื้อ</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
                            <div className="flex flex-col items-center text-center p-6 bg-neutral-700/50 rounded-xl">
                                <div className="bg-neutral-700 p-4 rounded-full mb-4">
                                    <Phone className="text-secondary" size={32} />
                                </div>
                                <p className="text-gray-400 text-sm mb-1">โทรศัพท์</p>
                                <a href="tel:0818648064" className="text-2xl font-bold hover:text-secondary transition-colors">
                                    081 - 8648064
                                </a>
                                <p className="text-gray-400 mt-1">คุณนุ้ย</p>
                            </div>

                            <div className="flex flex-col items-center text-center p-6 bg-neutral-700/50 rounded-xl">
                                <div className="bg-neutral-700 p-4 rounded-full mb-4">
                                    <div className="font-bold text-secondary text-2xl">LINE</div>
                                </div>
                                <p className="text-gray-400 text-sm mb-1">Line ID</p>
                                <p className="text-2xl font-bold">nuinuija1</p>
                            </div>

                            <div className="flex flex-col items-center text-center p-6 bg-neutral-700/50 rounded-xl">
                                <div className="bg-neutral-700 p-4 rounded-full mb-4">
                                    <MapPin className="text-secondary" size={32} />
                                </div>
                                <p className="text-gray-400 text-sm mb-1">ที่อยู่</p>
                                <p className="text-lg">
                                    จำหน่ายมูลค้างคาวแท้ 100% ปลีก-ส่ง<br />
                                    บริการจัดส่งทั่วประเทศ
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-neutral-700 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} มูลค้างคาวแท้ 100% โดย คุณนุ้ย. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
