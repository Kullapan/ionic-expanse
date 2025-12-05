import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const Nutrients = () => {
    const data = [
        { name: 'ฟอสฟอรัส (P)', value: 45, color: '#d4a373' }, // Earthy Gold
        { name: 'ไนโตรเจน (N)', value: 25, color: '#1a472a' }, // Deep Green
        { name: 'โพแทสเซียม (K)', value: 20, color: '#2d6a4f' }, // Lighter Green
        { name: 'ธาตุรอง/เสริม', value: 10, color: '#e9c46a' }, // Light Gold
    ];

    return (
        <section id="products" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Left Side: Text Content */}
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                            แหล่งรวมธาตุอาหารที่พืชต้องการ
                        </h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            มูลค้างคาวกินแมลงมีปริมาณความเข้มข้นของธาตุอาหารพืชสูงกว่าปุ๋ยอินทรีย์ชนิดอื่นๆ
                            โดยเฉพาะ <span className="font-bold text-secondary-dark">ธาตุฟอสฟอรัส (P)</span> ที่มีมากเป็นพิเศษ
                            ช่วยในการเร่งดอกและบำรุงผล
                        </p>

                        <div className="bg-neutral-100 p-6 rounded-xl border-l-4 border-primary mb-8">
                            <h3 className="font-bold text-xl mb-3 text-primary-dark">เหมาะสำหรับไม้ผลกลิ่นหอม</h3>
                            <ul className="grid grid-cols-2 gap-2 text-gray-700">
                                <li className="flex items-center gap-2">✅ ทุเรียน</li>
                                <li className="flex items-center gap-2">✅ ลิ้นจี่</li>
                                <li className="flex items-center gap-2">✅ กล้วยหอม</li>
                                <li className="flex items-center gap-2">✅ ลำไย</li>
                                <li className="flex items-center gap-2">✅ มะม่วง</li>
                                <li className="flex items-center gap-2">✅ และอื่นๆ</li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-bold text-lg text-gray-800">ประโยชน์ที่ได้รับ:</h4>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 ml-2">
                                <li>ช่วยปรับปรุงโครงสร้างดินให้ร่วนซุย</li>
                                <li>เพิ่มจุลินทรีย์ที่มีประโยชน์ในดิน</li>
                                <li>พืชดูดซึมสารอาหารได้ง่ายและรวดเร็ว</li>
                                <li>มีธาตุอาหารรองและเสริมครบถ้วน (แมกนีเซียม, แคลเซียม, ฯลฯ)</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Side: Chart/Visual */}
                    <div className="md:w-1/2 w-full h-[400px] bg-neutral-50 rounded-3xl p-8 shadow-inner flex flex-col items-center justify-center">
                        <h3 className="text-xl font-bold text-gray-700 mb-4">สัดส่วนธาตุอาหารโดยประมาณ</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                        <p className="text-sm text-gray-400 mt-4 text-center">* สัดส่วนอาจแตกต่างกันไปตามแหล่งที่มาธรรมชาติ</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Nutrients;
