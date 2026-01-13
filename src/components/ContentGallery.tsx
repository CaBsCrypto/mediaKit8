"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
    { id: 1, title: "Cyberpunk City Cinematic", thumbnail: "/placeholder-1.jpg" }, // EDITAR AQUI
    { id: 2, title: "Neon Tech Review", thumbnail: "/placeholder-2.jpg" }, // EDITAR AQUI
    { id: 3, title: "Future of AI Documentary", thumbnail: "/placeholder-3.jpg" }, // EDITAR AQUI
    { id: 4, title: "Digital Art Speedrun", thumbnail: "/placeholder-4.jpg" }, // EDITAR AQUI
    { id: 5, title: "Virtual Reality Tour", thumbnail: "/placeholder-5.jpg" }, // EDITAR AQUI
    { id: 6, title: "Tech Event Vlog", thumbnail: "/placeholder-6.jpg" }, // EDITAR AQUI
];

export default function ContentGallery() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold mb-12 text-center text-white">
                    <span className="border-b-4 border-neon-blue pb-2 inline-block">SELECTED WORKS</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map((video, index) => (
                        <motion.div
                            key={video.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative aspect-video bg-gray-900 rounded-lg overflow-hidden border border-white/10"
                        >
                            {/* Placeholder Gradient if no image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black group-hover:scale-110 transition-transform duration-500" />

                            {/* Hover Glow Border */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-blue transition-colors duration-300 z-10 rounded-lg" />
                            <div className="absolute inset-0 bg-neon-blue/0 group-hover:bg-neon-blue/10 transition-colors duration-300 z-10" />

                            {/* Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center z-20">
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                    className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 group-hover:bg-neon-blue group-hover:text-black transition-colors"
                                >
                                    <Play className="w-8 h-8 fill-current ml-1" />
                                </motion.div>
                            </div>

                            {/* Title */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-white font-bold truncate">{video.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
