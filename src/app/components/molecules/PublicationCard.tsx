"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

interface PublicationCardProps {
    title: string;
    year: string;
    imageSrc: string;
    downloadLink: string;
}

const PublicationCard: React.FC<PublicationCardProps> = ({
    title,
    year,
    imageSrc,
    downloadLink,
}) => {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative group rounded-2xl bg-gradient-to-br from-[#2b014d] to-black p-6 shadow-lg transition-all flex flex-col items-center justify-center text-center"
        >
            <div className="w-full flex justify-center items-center">
                <Image
                    src={imageSrc}
                    alt={title}
                    width={500}
                    height={700}
                    className="rounded-xl object-contain max-h-[500px] w-auto"
                />
            </div>

            <div className="mt-6 text-white">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm opacity-60">{year}</p>
            </div>

            {/* Hover Download Button */}
            <a
                href={downloadLink}
                download
                className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/70 opacity-0 transition-opacity group-hover:opacity-100"
            >
                <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-slate-200">
                    <Download size={16} />
                    Download
                </div>
            </a>
        </motion.div>
    );
};

export default PublicationCard;
