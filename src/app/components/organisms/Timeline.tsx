import Image from "next/image";

const timelineEvents = [

    // Left
    {
        date: "Aug 2020",
        imgSrc: "/timelines/aug2020.png",
        description:
            "The moment it all began—accepted into the Bachelor of Electrical Engineering program at Institut Teknologi Sepuluh Nopember.",
        side: "left",
    },
    {
        date: "Apr 2021",
        imgSrc: "/timelines/apr2021.png",
        description:
            "Armed with the basics of C++, I dove into my first apprenticeship with a robotics team.",
        side: "left",
    },
    {
        date: "May 2021",
        imgSrc: "/timelines/may2021.png",
        description:
            "The journey took a leap—earned a spot on IRIS, one of the most renowned teams at ITS.",
        side: "left",
    },
    {
        date: "Sept 2021",
        imgSrc: "/timelines/sept2021.png",
        description:
            "My first achievement! We secured the Grand Champion title at Kontes Robot Indonesia.",
        side: "right",
    },
    {
        date: "July 2022",
        imgSrc: "/timelines/july2022.png",
        description:
            "We clinched the Grand Champion title again, marking a 5-year winning streak.",
        side: "left",
    },
    {
        date: "Aug 2022",
        imgSrc: "/timelines/aug2022.png",
        description:
            "We secured 3rd place at the MSL RoboCup 2022 with just two weeks of preparation.",
        side: "right",
    },
    {
        date: "Sept 2021",
        imgSrc: "/timelines/sept2021.png",
        description:
            "My first achievement! We secured the Grand Champion title at Kontes Robot Indonesia.",
        side: "right",
    },
    {
        date: "July 2022",
        imgSrc: "/timelines/july2022.png",
        description:
            "We clinched the Grand Champion title again, marking a 5-year winning streak.",
        side: "right",
    },
    {
        date: "Aug 2022",
        imgSrc: "/timelines/aug2022.png",
        description:
            "We secured 3rd place at the MSL RoboCup 2022 with just two weeks of preparation.",
        side: "right",
    },
];

export default function Timeline() {
    const columns = 3;
    const rows = Math.ceil(timelineEvents.length / columns);

    const itemsInGridOrder = [];
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
            const index = col * rows + row;
            if (timelineEvents[index]) {
                itemsInGridOrder.push(timelineEvents[index]);
            }
        }
    }

    return (
        <div className="relative bg-gradient-to-b from-[#413072] to-black min-h-screen py-16 px-4">
            <h2 className="text-center text-white text-3xl md:text-5xl font-bold mb-12">
                The Spark Behind My Robotics Journey
            </h2>

            <div className="relative mx-auto max-w-[95%] md:max-w-[80%] grid grid-cols-1 md:grid-cols-3 gap-8">
                {itemsInGridOrder.map((event, index) => {
                    const isLeft = event.side === "left";
                    return (
                        <div key={index} className="relative flex flex-row items-center gap-4">
                            {isLeft ? (
                                <>
                                    <div className="flex flex-col items-end">
                                        <div>
                                            <div className="relative w-full max-w-[240px] p-3 text-white rounded-lg ">
                                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-purple-500 rounded-tl-lg"></div>
                                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-purple-500 rounded-tr-lg"></div>
                                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-purple-500 rounded-bl-lg"></div>
                                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500 rounded-br-lg"></div>
                                                <Image
                                                    src={event.imgSrc}
                                                    width={240}
                                                    height={160}
                                                    alt="Event"
                                                    className="rounded-md mb-2"
                                                    style={{ height: "auto", width: "100%" }}
                                                />
                                            </div>
                                            <div className="relative w-full max-w-[240px] p-4">
                                                <p className="text-sm leading-relaxed text-center">{event.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-white text-xl font-bold mt-2 text-left">
                                        {event.date}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="text-white text-xl font-bold mb-2 text-right">
                                        {event.date}
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <div>
                                            <div className="relative w-full max-w-[240px] p-3 text-white rounded-lg">
                                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-purple-500 rounded-tl-lg"></div>
                                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-purple-500 rounded-tr-lg"></div>
                                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-purple-500 rounded-bl-lg"></div>
                                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500 rounded-br-lg"></div>
                                                <Image
                                                    src={event.imgSrc}
                                                    width={240}
                                                    height={160}
                                                    alt="Event"
                                                    className="rounded-md mb-2"
                                                    style={{ height: "auto", width: "100%" }}
                                                />
                                            </div>
                                            <div className="relative w-full max-w-[240px] p-4">
                                                <p className="text-sm leading-relaxed text-center">{event.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}