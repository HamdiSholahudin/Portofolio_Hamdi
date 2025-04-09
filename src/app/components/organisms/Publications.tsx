import PublicationCard from "../molecules/PublicationCard";

const publications = [
    {
        title: "Use of Bird's Eye View for Lane Navigation in Autonomous Cars",
        year: "2025",
        imageSrc:
            "/docs/imgs/Use of Bird's Eye View for Lane Navigation in Autonomous Cars.png",
        downloadLink:
            "/docs/Use of Bird's Eye View for Lane Navigation in Autonomous Cars.pdf",
    },
    {
        title: "Gazebo Simulator for Wheeled Soccer Robot",
        year: "2023",
        imageSrc: "/docs/imgs/Gazebo Simulator for Wheeled Soccer Robot.png",
        downloadLink: "/docs/Gazebo Simulator for Wheeled Soccer Robot.pdf",
    },
    {
        title:
            "Potential Field Path Planning Pada Permainan Robot Sepak Bola Beroda",
        year: "2024",
        imageSrc:
            "/docs/imgs/Potential Field Path Planning Pada Permainan Robot Sepak Bola Beroda.png",
        downloadLink:
            "/docs/Potential Field Path Planning Pada Permainan Robot Sepak Bola Beroda.pdf",
    },
];

export default function Publications() {
    return (
        <section className="relative bg-gradient-to-b to-black from-[#1f012f] min-h-screen flex flex-col items-center py-12" id="publications">
            <h2 className="text-center text-blue-400 text-4xl font-bold mb-4">
                Publications
            </h2>

            {/* Top two items in 2-column grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4">
                {publications.slice(0, 2).map((pub, idx) => (
                    <PublicationCard key={idx} {...pub} />
                ))}
            </div>

            {/* Last item centered below */}
            <div className="mt-6 px-4 w-full flex justify-center">
                <div className="max-w-[500px] w-full">
                    <PublicationCard {...publications[2]} />
                </div>
            </div>
        </section>
    );
}
