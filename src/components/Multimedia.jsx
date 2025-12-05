import React from 'react';
import { Play } from 'lucide-react';

const Multimedia = () => {
    // Placeholder IDs - User can replace these with actual YouTube Video IDs
    // Example: https://www.youtube.com/watch?v=VIDEO_ID
    const videos = [
        { id: 'VIDEO_ID_1', title: 'กบนอกกะลา ขุมทรัพย์ถ้ำค้างคาว 1/4' },
        { id: 'VIDEO_ID_2', title: 'กบนอกกะลา ขุมทรัพย์ถ้ำค้างคาว 2/4' },
        { id: 'VIDEO_ID_3', title: 'กบนอกกะลา ขุมทรัพย์ถ้ำค้างคาว 3/4' },
        { id: 'VIDEO_ID_4', title: 'กบนอกกะลา ขุมทรัพย์ถ้ำค้างคาว 4/4' },
    ];

    return (
        <section className="py-20 bg-neutral-900 text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
                        รายการกบนอกกะลา
                    </h2>
                    <p className="text-gray-400 text-lg">
                        ตอน ขุมทรัพย์ถ้ำค้างคาว - เจาะลึกกระบวนการเก็บและคุณภาพของมูลค้างคาว
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {videos.map((video, index) => (
                        <div key={index} className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative group">
                            {/* Placeholder for when video ID is missing */}
                            {video.id.startsWith('VIDEO_ID') ? (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-800 border border-neutral-700">
                                    <Play size={48} className="text-secondary mb-4 opacity-50" />
                                    <p className="text-gray-400 font-medium">{video.title}</p>
                                    <p className="text-xs text-gray-600 mt-2">(Video ID Required)</p>
                                </div>
                            ) : (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${video.id}`}
                                    title={video.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Multimedia;
