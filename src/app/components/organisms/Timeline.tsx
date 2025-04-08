import Image from "next/image";

const timelineEvents = [
    {
        date: "Aug 2020",
        imgSrc: "/timelines/aug2020.png", // Update with actual paths
        description:
            "The moment it all began—accepted into the Bachelor of Electrical Engineering program at Institut Teknologi Sepuluh Nopember.",
    },
    {
        date: "Apr 2021",
        imgSrc: "/timelines/apr2021.png",
        description:
            "Armed with the basics of C++, I dove into my first apprenticeship with a robotics team.",
    },
    {
        date: "May 2021",
        imgSrc: "/timelines/may2021.png",
        description:
            "The journey took a leap—earned a spot on IRIS, one of the most renowned teams at ITS.",
    },
    {
        date: "Sept 2021",
        imgSrc: "/timelines/sept2021.png",
        description:
            "My first achievement! We secured the Grand Champion title at Kontes Robot Indonesia.",
    },
    {
        date: "July 2022",
        imgSrc: "/timelines/july2022.png",
        description:
            "We clinched the Grand Champion title again, marking a 5-year winning streak.",
    },
    {
        date: "Aug 2022",
        imgSrc: "/timelines/aug2022.png",
        description:
            "We secured 3rd place at the MSL RoboCup 2022 with just two weeks of preparation.",
    },
    {
        date: "Sept 2021",
        imgSrc: "/timelines/sept2021.png",
        description:
            "My first achievement! We secured the Grand Champion title at Kontes Robot Indonesia.",
    },
    {
        date: "July 2022",
        imgSrc: "/timelines/july2022.png",
        description:
            "We clinched the Grand Champion title again, marking a 5-year winning streak.",
    },
    {
        date: "Aug 2022",
        imgSrc: "/timelines/aug2022.png",
        description:
            "We secured 3rd place at the MSL RoboCup 2022 with just two weeks of preparation.",
    },
];

export default function Timeline() {
    return (
        <div className="relative bg-gradient-to-b from-[#413072] to-black min-h-screen py-16 px-4">
            <h2 className="text-center text-white text-3xl md:text-5xl font-bold mb-12">
                The Spark Behind My Robotics Journey
            </h2>

            <div className="relative mx-auto max-w-[95%] md:max-w-[80%]">
                {/* Desktop vertical lines */}
                <div className="hidden md:block absolute inset-y-0 left-[14.3%] w-1 bg-purple-500/50 z-0" />
                <div className="hidden md:block absolute inset-y-0 left-[50%] w-1 bg-purple-500/50 z-0" />
                <div className="hidden md:block absolute inset-y-0 left-[85.3%] w-1 bg-purple-500/50 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-24 relative z-10">
                    {timelineEvents.map((event, index) => (
                        <div
                            key={index}
                            className="relative flex justify-center items-start"
                        >
                            <div className="relative w-full max-w-sm p-6 bg-gray-900 text-white rounded-lg shadow-lg border border-purple-500">
                                <div className="text-lg font-semibold">{event.date}</div>
                                <Image
                                    src={event.imgSrc}
                                    width={400}
                                    height={300}
                                    alt="Event"
                                    className="mt-2 rounded-lg"
                                />
                                <p className="mt-2 text-sm">{event.description}</p>

                                {/* Dot on timeline */}
                                <div className="absolute left-1/2 -top-3 w-4 h-4 bg-purple-500 rounded-full transform -translate-x-1/2 z-20" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
