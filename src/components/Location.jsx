import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Location = () => {
    return (
        <section className="py-20 bg-neutral-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">มาเยี่ยมมาดูสินค้าของเรา</h2>
                    <p className="text-lg text-gray-600">
                        อยากเห็นของจริง? แวะมาพูดคุยและดูสินค้าได้ที่หน้าร้านของเรา
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
                    {/* Map Container */}
                    <div className="w-full md:w-2/3 h-[400px] md:h-[500px] relative bg-gray-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.899368545806!2d100.6186883!3d13.7245601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQzJzI4LjQiTiAxMDDCsDM3JzA3LjMiRQ!5e0!3m2!1sen!2sth!4v1635783456789!5m2!1sen!2sth"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            title="Google Maps Location"
                            className="absolute inset-0"
                        ></iframe>
                        {/* Note: Using a generic embed link as placeholder since the specific coordinate link provided doesn't directly give an embed code without an API key or specific embed URL generation. 
                However, for the button below, I will use the direct link provided by the user. */}
                    </div>

                    {/* Info Panel */}
                    <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col justify-center bg-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-16 -mt-16"></div>

                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                                <MapPin size={32} />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-800 mb-4">มูลค้างคาวแท้ คุณนุ้ย</h3>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                ศูนย์รวมปุ๋ยอินทรีย์คุณภาพสูง พร้อมให้คำปรึกษาเรื่องการเกษตรครบวงจร
                            </p>

                            <div className="space-y-4">
                                <a
                                    href="https://maps.app.goo.gl/rKhgcjFViuiYiGWU6"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
                                >
                                    <Navigation size={20} className="group-hover:-translate-y-1 transition-transform" />
                                    นำทางไปที่ร้าน
                                </a>
                                <p className="text-center text-sm text-gray-400">
                                    เปิดทุกวัน 08:00 - 17:00 น.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;
