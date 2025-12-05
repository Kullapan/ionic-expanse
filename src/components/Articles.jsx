import React, { useState } from 'react';
import { ArrowRight, Star, ShieldAlert, TrendingUp, X } from 'lucide-react';

const Articles = () => {
    const [selectedArticle, setSelectedArticle] = useState(null);

    const articles = [
        {
            id: 1,
            image: "/article_durian_secret.png",
            category: "เทคนิคการเกษตร",
            title: "ทุเรียนหวานเจี๊ยบ! เคล็ดลับที่สวนดังไม่เคยบอกคุณ",
            description: "ทำไมสวนข้างๆ ถึงขายดี? เจาะลึกธาตุอาหารลับที่ทำให้ทุเรียนเนื้อแน่น หวานหอม จนล้งต้องจองคิว",
            icon: <Star className="text-secondary" size={20} />,
            content: (
                <div className="space-y-4 text-gray-700">
                    <p className="font-bold text-lg">เคยสงสัยไหม? ทำไมทุเรียนบางสวนถึงหวานมัน เนื้อเนียนละเอียด แต่บางสวนกลับจืดชืด เนื้อเละ?</p>
                    <p>คำตอบไม่ได้อยู่ที่ "ดวง" แต่อยู่ที่ "อาหาร" ที่คุณป้อนให้ต้นทุเรียนครับ!</p>

                    <h4 className="text-xl font-bold text-primary mt-6">ความลับคือ "ฟอสฟอรัส" และ "โพแทสเซียม" ธรรมชาติ</h4>
                    <p>ในช่วงสะสมอาหารและสร้างเนื้อ ทุเรียนต้องการธาตุอาหารที่แม่นยำ:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>ฟอสฟอรัส (P):</strong> ช่วยระเบิดราก สร้างพลังงานให้ต้นพร้อมออกดอก</li>
                        <li><strong>โพแทสเซียม (K):</strong> พระเอกตัวจริงที่ช่วย "เข้าสี" ทำใหเนื้อเหลืองสวย รสชาติหวานเจี๊ยบ และกลิ่นหอมละมุน</li>
                    </ul>

                    <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200 my-6">
                        <h5 className="font-bold text-yellow-800 mb-2">💡 Pro Tip:</h5>
                        <p className="text-sm">
                            ปุ๋ยเคมีอาจให้ผลไว แต่รสชาติมักจะ "ปร่า" ไม่นัวเท่าปุ๋ยอินทรีย์ มูลค้างคาวแท้ของเรามีธาตุอาหารเหล่านี้ในรูปแบบที่พืชดูดซึมได้ทันที แถมยังมี "เอนไซม์" ธรรมชาติที่ช่วยให้รสชาติกลมกล่อมขึ้นแบบที่เคมีเลียนแบบไม่ได้!
                        </p>
                    </div>

                    <p>อยากให้ทุเรียนปีนี้ "ปัง" จนล้งต้องแย่งกันซื้อ ลองเปลี่ยนมาเติม "ความหวานธรรมชาติ" ด้วยมูลค้างคาวดูสิครับ รับรองว่าลูกค้าติดใจแน่นอน!</p>
                </div>
            )
        },
        {
            id: 2,
            image: "/usage_mix_soil.png",
            category: "การปรับปรุงดิน",
            title: "ดินพัง แก้ได้! เปลี่ยนดินเสียให้เป็นทองด้วยสิ่งนี้",
            description: "อย่าเพิ่งถอดใจถ้าดินเสื่อมสภาพ มาดูวิธีฟื้นฟูโครงสร้างดินแบบเร่งด่วน ให้กลับมาร่วนซุย ปลูกอะไรก็งาม",
            icon: <TrendingUp className="text-primary" size={20} />,
            content: (
                <div className="space-y-4 text-gray-700">
                    <p className="font-bold text-lg">ปลูกอะไรก็แคระแกร็น? ใส่ปุ๋ยเท่าไหร่ก็ไม่โต? เช็คด่วน! ดินของคุณอาจกำลัง "ป่วย" อยู่</p>
                    <p>ดินแข็งเป็นดาน ดินกรด ดินเค็ม... ปัญหาเหล่านี้เกิดจากการใช้เคมีสะสมมานาน จนจุลินทรีย์ในดินตายเกลี้ยง!</p>

                    <h4 className="text-xl font-bold text-primary mt-6">กู้ชีพดินด่วน ด้วย "ระเบิดดินด้าน" ธรรมชาติ</h4>
                    <p>มูลค้างคาวไม่ได้มีดีแค่ธาตุอาหาร แต่คือ "บ้าน" ของจุลินทรีย์นับล้านตัวที่จะลงไปช่วยพรวนดินให้คุณ:</p>
                    <ol className="list-decimal list-inside space-y-2 ml-4">
                        <li><strong>ปรับโครงสร้าง:</strong> ช่วยให้เม็ดดินจับตัวกันหลวมๆ รากเดินสะดวก อากาศถ่ายเท</li>
                        <li><strong>ปรับ pH:</strong> ช่วยลดความเป็นกรดในดิน ให้เหมาะกับการดูดซึมสารอาหาร</li>
                        <li><strong>อุ้มน้ำ:</strong> ช่วยให้ดินเก็บความชื้นได้นานขึ้น พืชทนแล้งได้ดีขึ้น</li>
                    </ol>

                    <div className="bg-green-50 p-4 rounded-xl border border-green-200 my-6">
                        <h5 className="font-bold text-green-800 mb-2">🌱 ผลลัพธ์ที่เห็นได้ชัด:</h5>
                        <p className="text-sm">
                            เพียงโรยมูลค้างคาวรอบทรงพุ่มแล้วรดน้ำตาม ภายใน 2-3 สัปดาห์ คุณจะสังเกตเห็นว่า "ไส้เดือน" เริ่มกลับมา! นั่นคือสัญญาณว่าดินของคุณเริ่มกลับมามีชีวิตแล้วครับ
                        </p>
                    </div>
                </div>
            )
        },
        {
            id: 3,
            image: "/hero_background.png",
            category: "เตือนภัยเกษตรกร",
            title: "ระวังของปลอม! วิธีดูมูลค้างคาวแท้ ดูยังไงไม่ให้โดนหลอก",
            description: "เงินทองหายาก อย่าให้ใครมาหลอกขายปุ๋ยผสมดิน เช็คให้ชัวร์ก่อนจ่ายเงิน ด้วย 3 จุดสังเกตง่ายๆ",
            icon: <ShieldAlert className="text-accent" size={20} />,
            content: (
                <div className="space-y-4 text-gray-700">
                    <p className="font-bold text-lg">"ถูกกว่านิดหน่อย แต่ได้ดินมาครึ่งกระสอบ" ... คุ้มไหมครับ?</p>
                    <p>วงการนี้ของปลอมเยอะมาก! พ่อค้าหัวใสบางคนเอามูลค้างคาวมาผสมดิน ผสมแกลบดำ แล้วหลอกขายราคาถูก เกษตรกรซื้อไปใส่ก็ไม่ได้ผล เสียเงินฟรี</p>

                    <h4 className="text-xl font-bold text-accent mt-6">3 จุดสังเกต "มูลค้างคาวแท้" ต้องแบบนี้!</h4>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <span className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">1</span>
                            <div>
                                <strong>น้ำหนักต้องเบา:</strong> มูลค้างคาวแท้จะมีความฟู เบา ถ้ากระสอบเล็กแต่หนักอึ้ง ให้สงสัยไว้ก่อนว่า "ผสมดิน"
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">2</span>
                            <div>
                                <strong>กลิ่นต้องไม่ฉุนกึก:</strong> ของแท้จะมีกลิ่นหมักตามธรรมชาติ ไม่เหม็นเน่าเหมือนมูลสัตว์สด และไม่มีกลิ่นสารเคมีรุนแรง
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="bg-accent text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">3</span>
                            <div>
                                <strong>ละลายน้ำแล้วต้องมีกากน้อย:</strong> ลองเอาไปละลายน้ำดูครับ ของแท้ส่วนใหญ่จะละลายได้ดี หรือตกตะกอนเป็นอินทรีย์วัตถุละเอียด ไม่ใช่เม็ดทรายหรือก้อนดินเหนียว
                            </div>
                        </li>
                    </ul>

                    <div className="bg-red-50 p-4 rounded-xl border border-red-200 my-6">
                        <h5 className="font-bold text-red-800 mb-2">🛡️ การันตีจากเรา:</h5>
                        <p className="text-sm">
                            มูลค้างคาวของเรา "ขุดเอง คัดเอง บรรจุเอง" ไม่ผ่านพ่อค้าคนกลาง มั่นใจได้เลยว่า <strong>แท้ 100% ไม่ผสมดินแม้แต่เม็ดเดียว</strong> ถ้าตรวจเจอว่าปลอม ยินดีคืนเงินครับ!
                        </p>
                    </div>
                </div>
            )
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">สาระน่ารู้เพื่อเกษตรกรยุคใหม่</h2>
                    <p className="text-lg text-gray-600">อัปเดตเทคนิคและข้อมูลดีๆ ที่จะช่วยให้ผลผลิตของคุณก้าวกระโดด</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <article
                            key={article.id}
                            className="bg-neutral-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-200 flex flex-col h-full"
                            onClick={() => setSelectedArticle(article)}
                        >
                            {/* Image Container */}
                            <div className="h-56 overflow-hidden relative flex-shrink-0">
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider z-10 shadow-sm">
                                    {article.category}
                                </div>
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-2 mb-3">
                                    {article.icon}
                                    <span className="text-sm text-gray-500 font-medium">บทความแนะนำ</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors leading-tight">
                                    {article.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                                    {article.description}
                                </p>
                                <div className="mt-auto flex items-center text-primary font-bold text-sm group-hover:translate-x-2 transition-transform">
                                    อ่านเพิ่มเติม <ArrowRight size={16} className="ml-1" />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Article Modal */}
            {selectedArticle && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedArticle(null)}>
                    <div
                        className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fadeIn"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedArticle(null)}
                            className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full text-gray-800 transition-colors z-10"
                        >
                            <X size={24} />
                        </button>

                        {/* Modal Image */}
                        <div className="h-64 sm:h-80 w-full relative">
                            <img
                                src={selectedArticle.image}
                                alt={selectedArticle.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <div className="inline-block bg-primary px-3 py-1 rounded-full text-xs font-bold mb-3">
                                    {selectedArticle.category}
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                                    {selectedArticle.title}
                                </h3>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6 sm:p-8">
                            {selectedArticle.content}

                            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center">
                                <a
                                    href="#contact"
                                    onClick={() => setSelectedArticle(null)}
                                    className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg flex items-center gap-2"
                                >
                                    สนใจสั่งซื้อทันที <ArrowRight size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Articles;
