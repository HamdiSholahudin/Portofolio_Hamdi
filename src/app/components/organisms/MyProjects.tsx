/** @format */

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";

/* =================== Easing (TS-safe) =================== */
const EASE_OUT: Transition["ease"] = [0.16, 1, 0.3, 1];

/* =================== Types & Data =================== */

type Meta = { role?: string; period?: string };

type RichSubSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type RichSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subSections?: RichSubSection[];
};

/* —— Stack categorization —— */
type StackCategory =
  | "microcontroller"
  | "sensor"
  | "firmware"
  | "protocol"
  | "network"
  | "iot"
  | "software"
  | "web"
  | "mobile"
  | "db"
  | "cloud"
  | "power"
  | "other";

type StackToken =
  | string
  | {
      label: string;
      category?: StackCategory; // e.g. "microcontroller"
      colorClass?: string; // optional full Tailwind classes override
    };

type Project = {
  id: string;
  title: string;
  subtitle?: string;
  summary: string;
  cover?: string;
  website?: string;
  repository?: string; // ⬅️ new
  video?: {
    // ⬅️ new
    title?: string;
    provider?: "gdrive" | "youtube" | "vimeo" | "file";
    url: string; // original link
    embedUrl: string; // embeddable link (iframe)
  };
  bgPos?: string;
  bgTopPercent?: number;
  scale?: number;
  images?: string[];
  highlights?: string[];
  meta?: Meta;
  stack?: StackToken[];
  sections?: RichSection[];
};

/* =============== Auto-link any URL in text =============== */
function AutoLinkText({
  text,
  className,
  stopPropagation = false,
}: Readonly<{
  text: string;
  className?: string;
  stopPropagation?: boolean;
}>) {
  // Simple http/https/www URL matcher (no markdown)
  const urlRegex = /(https?:\/\/[^\s)]+)|(\bwww\.[^\s)]+)/gi;
  const parts = text.split(urlRegex);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (!part) return null;
        const isUrl = /^(https?:\/\/|www\.)/i.test(part);
        if (!isUrl) return <span key={i}>{part}</span>;

        const href = part.startsWith("http") ? part : `https://${part}`;
        const onClick = stopPropagation
          ? (e: React.MouseEvent) => e.stopPropagation()
          : undefined;

        return (
          <a
            key={i}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            onClick={onClick}
            className='underline underline-offset-4 decoration-blue-400/70 hover:decoration-blue-300 hover:text-white'
          >
            {part} ↗
          </a>
        );
      })}
    </span>
  );
}

/* =================== Data (Inline di Array) =================== */
const PROJECTS: Project[] = [
  {
    id: "esp32-air-quality-logger",
    title: "ESP32 Air Quality Data Logger",
    subtitle: "Embedded Systems • Data Logging • IoT",
    summary:
      "Portable air-quality data logger for a sub-district office in Bandung Regency. ESP32 reads multi-parameter BME688 data (temp, humidity, pressure, gas), timestamps via DS1307 RTC, logs to SD Card (CSV), and shows live values on a P10 LED Matrix.",
    cover: "/project/proj_AQI.webp", // hero: device in operation with P10 display on
    repository:
      "https://github.com/HamdiSholahudin/ESP32_IAQ_Monitor_P5Display_Logger.git",
    images: [
      // "/projects/airlogger/device-front.webp",
      // "/projects/airlogger/p10-led-matrix.webp",
      // "/projects/airlogger/sdcard-logging.webp",
    ],
    highlights: [
      "Multi-parameter sensing (BME688): Temperature, Humidity, Pressure, Gas (VOC/IAQ).",
      "Real-time visualization on P10 LED Matrix (alternating metrics).",
      "Accurate CSV logging to SD Card with DS1307 RTC timestamps.",
    ],
    meta: { role: "Sole Developer & System Designer" },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "BME688", category: "sensor" },
      { label: "P10 LED Matrix", category: "other" },
      { label: "Arduino IDE (C++)", category: "firmware" },
      { label: "Data Logging", category: "software" },
    ],
    sections: [
      {
        title: "Key Features",
        subSections: [
          {
            title: "Multi-Parameter Monitoring",
            bullets: [
              "BME688 measures Temperature, Humidity, Pressure, and Gas Quality (VOC).",
            ],
          },
          {
            title: "Real-Time Visualization",
            bullets: [
              "Live, alternating metric display on a P10 LED Matrix panel for on-site feedback.",
            ],
          },
          {
            title: "Accurate Data Logging",
            bullets: [
              "Automatic CSV logging to SD Card with DS1307 RTC timestamps for precise historical analysis.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Data Flow",
            bullets: [
              "BME688 + DS1307 RTC over I²C → ESP32 for sampling & timestamping.",
              "ESP32 outputs to P10 LED Matrix (visualization) and SD Card (CSV logging over SPI).",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "Microcontroller: ESP32.",
              "Sensor: BME688 (Temp, RH, Pressure, Gas).",
              "Clock: DS1307 RTC (I²C).",
              "Storage: MicroSD Card Module (SPI).",
              "Display: P10 LED Matrix Panel.",
            ],
          },
          {
            title: "Software",
            bullets: [
              "Development: Arduino IDE (C++).",
              "Libraries: PxMatrix (atau setara) untuk P10, lib BME688 & DS1307.",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes",
            bullets: [
              "Local monitoring solution for indoor air quality at an office site.",
              "Historical trend analysis enabled via timestamped CSV logs.",
              "Raised awareness with immediate on-site visual feedback.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "integrated-smart-greenhouse",
    title: "Integrated Smart Greenhouse System",
    subtitle:
      "A UNINUS Faculty of Engineering & Agriculture Collaboration • 2024",
    summary:
      // URL disisipkan langsung di dalam teks → akan otomatis jadi link oleh AutoLinkText
      "A collaborative smart greenhouse for modernizing on-campus agriculture at UNINUS. IoT-based micro-climate monitoring with automated control across Smart Room, Aeroponic, and Hydroponic—also serving as a data-driven research platform. View Live Demo WEB: https://www.smartgreenhouseuninus.com/",
    cover: "/project/sgh.webp", // hero visual di UI
    website: "https://www.smartgreenhouseuninus.com/",
    images: [
      "/project/Dash_farming.webp",
      "/project/sgh1.webp",
      // "/projects/greenhouse/node-red-flow.webp",
    ],
    highlights: [
      "Closed-loop micro-climate automation (temp, humidity, light, CO₂) with adjustable set-points.",
      "Aeroponic & Hydroponic: Auto/Manual pH and AB-Mix dosing, scheduling, and auto refills.",
      "End-to-end web platform with real-time charts and multi-range history (RT, 1h, 6h, 1d, 1w, 1m, 6m).",
    ],
    meta: { role: "Technical Lead", period: "2024" },
    stack: [
      { label: "Smart Farming", category: "iot" },
      { label: "MQTT", category: "protocol" },
      { label: "Node-RED", category: "iot" },
      { label: "ESP32-S3", category: "microcontroller" },
      { label: "Modbus-RTU", category: "protocol" },
      { label: "RS485", category: "network" },
      { label: "Laravel", category: "web" },
      { label: "WiFi", category: "network" },
      { label: "Platform.io", category: "firmware" },
    ],
    sections: [
      {
        title: "Project Summary",
        paragraphs: [
          "As a collaborative project between the Faculty of Engineering and the Faculty of Agriculture at UNINUS, this system introduces an IoT-based platform for micro-climate monitoring and automated control across three farming methods—Smart Room, Aeroponic, and Hydroponic—while also serving as a data-driven research platform.",
        ],
      },
      {
        title: "My Role: Technical Lead",
        paragraphs: [
          "Led a team of 8+ Engineering students. Designed the IoT architecture, selected the technology stack, integrated all subsystems, and ensured the delivery of project milestones.",
        ],
      },
      {
        title: "Key Features & System Capabilities",
        subSections: [
          {
            title: "Smart Room Greenhouse",
            bullets: [
              "Closed-loop micro-climate automation (temperature, humidity, light, CO₂).",
              "Automated cooling system with adjustable set-points and manual override.",
              "Water consumption monitoring via tank level (capacity ≤1500 L).",
            ],
          },
          {
            title: "Smart Aeroponic System",
            bullets: [
              "Adjustable pH control (Auto/Manual) with pH-Up/Down dosing pumps.",
              "Automated and manual AB-Mix nutrient dosing.",
              "Adjustable spray timing (Auto) and automatic tank refills.",
            ],
          },
          {
            title: "Smart Hydroponic System",
            bullets: [
              "Adjustable pH & TDS control (via AB-Mix) to target set-points (Auto/Manual).",
              "Monitors flow rate, water volume (0–80 cm), and water temperature.",
              "Automatic tank refill when water level is ≤10 cm.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Communication",
            bullets: [
              "Data flow orchestrated using MQTT via Node-RED.",
              "Field devices communicate via Modbus-RTU over RS485.",
              "Dedicated Wi-Fi network for system connectivity.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "Each control node utilizes an ESP32-S3 for sensor acquisition and actuator control (fans, pumps, valves, lights and etc).",
            ],
          },
          {
            title: "Platform & Dashboard",
            bullets: [
              "Web platform built with Laravel for authentication, APIs, and admin panel.",
              "Real-time control, manual override, and per-zone scheduling.",
              "Historical data export in CSV, PDF, and Excel formats.",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes & Metrics",
            bullets: [
              "Up to 50% savings in water and energy consumption through automation.",
              "Around 20% reduction in system errors by optimizing data processing.",
              "Decreased pesticide use and adoption of more sustainable, modern farming practices on campus.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "iot-microclimate-tropical-greenhouse",
    title: "IoT Microclimate Control for Tropical Greenhouses",
    subtitle: "Bachelor Thesis • Smart Farming • Data Analytics",
    summary:
      "An ESP32 + Blynk–based microclimate monitoring & control system for tropical greenhouses. Tracks temperature, indoor/outdoor humidity, soil moisture, and light; runs auto/manual control; validated for 8 days against reference instruments, showing <5% average error and R²≈1.0 (humidity).",
    cover: "/project/TA_cove.webp", // hero: dashboard/PCB/architecture diagram
    images: ["/project/TA.webp", "/project/TA1.webp", "/project/TA2.webp"],
    highlights: [
      "Multi-zone climate control: cooler, exhaust fan, pump, grow light.",
      "Dual modes: Automatic (threshold-based) & Manual (dashboard).",
      "8-day validation: <5% avg error; humidity R² up to 0.9994.",
    ],
    meta: { role: "Sole Developer & Researcher", period: "2024" },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "Blynk", category: "iot" },
      { label: "KiCad", category: "software" },
      { label: "PCB Design", category: "other" },
      { label: "Data Analytics", category: "software" },
      { label: "WiFi", category: "network" },
    ],
    sections: [
      {
        title: "Project Summary",
        paragraphs: [
          "In response to climate-change impacts on tropical agriculture, this thesis develops an IoT microclimate system for greenhouses. An ESP32 reads temperature, indoor/outdoor humidity, soil moisture, and light intensity, while Blynk provides real-time dashboards and control.",
          "Data was validated against conventional instruments for 8 days, confirming accuracy and reliability for maintaining optimal plant-growth conditions.",
        ],
      },
      {
        title: "My Role: Sole Developer & Researcher",
        paragraphs: [
          "End-to-end ownership: literature review, system architecture, custom double-layer PCB in KiCad, ESP32 firmware (acquisition & control logic), Blynk integration, 8-day testing, validation, and performance analysis.",
        ],
      },
      {
        title: "Key Features & System Capabilities",
        subSections: [
          {
            title: "Multi-Zone Climate Control",
            bullets: [
              "Actively manages evaporative cooler, exhaust fan, pump, and grow light.",
              "Maintains parameters within predefined thresholds for stable conditions.",
            ],
          },
          {
            title: "Dual Operation Modes",
            bullets: [
              "Automatic: threshold logic (e.g., temperature > set point → cooler ON).",
              "Manual: direct actuation via Blynk dashboard.",
            ],
          },
          {
            title: "Data Analysis & Validation",
            bullets: [
              "8-day data validation vs reference instruments.",
              "Low average error (<5%) and high correlation (humidity R² up to 0.9994).",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Data Flow",
            bullets: [
              "Inputs: 2× DHT22 (indoor/outdoor temp & RH), Soil Moisture, BH1750 (lux).",
              "Processing: ESP32 executes control logic and shows status on 20×4 LCD.",
              "Outputs: WiFi → Blynk Cloud; ESP32 drives actuators via relay module.",
              "Interface: Blynk web & mobile dashboards for monitoring and control.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "Custom double-layer PCB (KiCad) integrating ESP32, sensors, and relay module.",
              "Sensors: 2× DHT22, Soil Moisture, BH1750.",
              "Actuators: DC evaporative cooler, DC exhaust fan, water pump, grow light lamp.",
            ],
          },
          {
            title: "Platform & Software",
            bullets: [
              "IoT Platform: Blynk for dashboard, control, and historical charts.",
              "Control Logic: threshold-based actions (e.g., soil moisture < 65% → Pump ON).",
            ],
          },
        ],
      },
      {
        title: "Project Impact & Future Improvements",
        subSections: [
          {
            title: "Impact",
            bullets: [
              "Validated accuracy: humidity R² up to 0.9994 and <5% average error across tests.",
              "Stabilized greenhouse microclimate vs fluctuating outdoor conditions.",
              "Solid foundation for extended smart-farming research (journal-ready).",
            ],
          },
          {
            title: "Future Improvements",
            bullets: [
              "Further sensor calibration for even lower error rates.",
              "Add more environmental variables for broader analysis.",
              "Explore ML for predictive analytics and smarter control.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "potaro-aerophonic",
    title: "“POTARO” — Automated Aeroponic Irrigation",
    subtitle: "Smart Farming • Aeroponics • Embedded Systems",
    summary:
      "An IoT-based automated aeroponic irrigation system that improves water and nutrient efficiency through real-time, scheduled control—managed via a user-friendly Blynk interface.",
    // taruh foto hardware (exterior/interior) sebagai visual utama
    cover: "/project/potaro_cav.webp",
    images: [
      "/project/Potaro.webp",
      "/project/Potaro1.webp",
      // "/projects/potaro/blynk-dashboard.webp",
    ],
    highlights: [
      "Dual control modes: Automated schedule or manual override via app.",
      "Real-time reservoir level monitoring with ultrasonic sensor.",
      "Remote monitoring & control through the Blynk Platform over Wi-Fi.",
    ],
    meta: { role: "Hardware & IoT Developer", period: "2024" },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "Ultrasonic Sensor", category: "sensor" },
      { label: "12V Pump", category: "power" },
      { label: "Relay", category: "power" },
      { label: "Blynk", category: "iot" },
      { label: "WiFi", category: "network" },
      { label: "Platform.io", category: "firmware" },
    ],
    sections: [
      {
        title: "Key Features",
        subSections: [
          {
            title: "Automated & Manual Control",
            bullets: [
              "Dual modes: fully automated watering schedules or manual intervention as needed.",
            ],
          },
          {
            title: "Real-time Water Level Monitoring",
            bullets: [
              "Ultrasonic sensor continuously tracks reservoir level to ensure pump supply availability.",
            ],
          },
          {
            title: "Remote Control Interface",
            bullets: [
              "Full Blynk Platform integration—monitor and control from anywhere over Wi-Fi.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Control Logic",
            bullets: [
              "Automatic mode runs 24/7 with a 5-minute ON / 15-minute OFF spray cycle.",
              "ESP32 auto-refresh once every 24 hours for long-term stability.",
            ],
          },
          {
            title: "Hardware & Actuators",
            bullets: [
              "ESP32 microcontroller manages I/O and schedules.",
              "12V pump driven via relay to deliver nutrient solution to spray nozzles.",
            ],
          },
          {
            title: "Connectivity & Platform",
            bullets: [
              "Device connects over Wi-Fi.",
              "Real-time monitoring and control implemented using the Blynk Platform.",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes",
            bullets: [
              "Increased efficiency: precise automated irrigation improves water and nutrient usage.",
              "24/7 reliability: continuous operation with predefined schedules and daily auto-refresh.",
              "Better accessibility: remote monitoring and control via mobile application.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "lora-forest-fire-detector",
    title: "LoRa-Based Forest Fire Detector",
    subtitle: "IoT • LoRaWAN • Environmental Safety",
    summary:
      "This project prototypes an IoT-based early warning system for forest fire detection. The system integrates a BME688 sensor for real-time acquisition of critical environmental parameters: temperature, humidity, pressure, and gas (VOCs). As an initial prototype powered by a 18650 battery, the device was tested by transmitting data via LoRa long-range communication to the Antares platform within an urban environment, successfully validating the architecture for remote monitoring.",
    // Main visual from your PDF (finished prototype). Others (block diagram, 3D, Antares) can go into sections.
    cover: "/project/forest_fire.webp",
    images: [
      // "/projects/wildfire/prototype-hero.webp",
      // "/projects/wildfire/block-diagram.webp",
      // "/projects/wildfire/enclosure-3d.webp",
      // "/projects/wildfire/antares-dashboard.webp",
    ],
    highlights: [
      "Multi-parameter sensing with BME688 (temp, humidity, pressure, VOC/IAQ).",
      "Long-range LoRa telemetry (~5 km field test) to gateway & cloud dashboard.",
      "Energy harvesting via mini solar panel + supercapacitor/18650 battery.",
    ],
    meta: { period: "2023" },
    stack: [
      { label: "STM32L151", category: "microcontroller" },
      { label: "BME688", category: "sensor" },
      { label: "LoRa/LoRaWAN", category: "network" },
      { label: "Antares (IoT Cloud)", category: "cloud" },
      { label: "STM32CubeMX", category: "firmware" },
      { label: "PlatformIO", category: "firmware" },
      { label: "3D Print", category: "other" },
    ],
    sections: [
      {
        title: "Key Features",
        subSections: [
          {
            title: "Multi-Parameter Sensing",
            bullets: [
              "BME688 with AI capability to read temperature, humidity, pressure, and VOCs (IAQ) as early fire indicators.",
            ],
          },
          {
            title: "Long-Range Communication",
            bullets: [
              "LoRa wireless telemetry to a gateway; ~5 km coverage during field testing—suited for wide forest areas.",
            ],
          },
          {
            title: "Energy Harvesting System",
            bullets: [
              "Mini solar panel powering a supercapacitor or 18650 battery for off-grid, energy-efficient operation.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Data Flow",
            bullets: [
              "BME688 over I²C → STM32L151 (low-power MCU) for sampling & preprocessing.",
              "LoRa module over SPI sends payloads to a gateway.",
              "Gateway forwards data to Antares platform for JSON monitoring & analysis.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "Low-power STM32L151 on a custom single-board PCB.",
              "3D-printed enclosure (SolidWorks) housing sensors, radio, power stage, and solar input.",
            ],
          },
          {
            title: "Software",
            bullets: [
              "Pin/peripheral & clock configuration with STM32CubeMX.",
              "Main firmware development in PlatformIO (C/C++).",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes",
            bullets: [
              "Functional prototype: detected combustion smoke gas and reliably transmitted telemetry to the dashboard.",
              "Foundation for future development: architecture & codebase enable more advanced, higher-accuracy wildfire sensors.",
              "Technology validation: demonstrated viability of BME688 + LoRa for remote environmental monitoring.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "bus-stop-air-quality",
    title: "Bus Stop Air Quality Monitoring (ConnectX Air)",
    subtitle: "IoT • Smart City • Environmental Tech",
    summary:
      "Final project for MSIB 'IoT Development for Smart Industry'. ESP32-based multi-parameter air monitoring (MQ-135, MQ-2, DHT22) with GPS NEO6 for location, streaming to Blynk Cloud for live mobile/web dashboards.",
    // Hero visual (Blynk dashboard / hardware photo)
    cover: "/project/AQI_MQ135.webp",
    // GitHub & Video
    repository:
      "https://github.com/HamdiSholahudin/Final-Project-Study-independent-MySkill-Kelompok-1.git",
    video: {
      title: "Mini Demo – ConnectX Air",
      provider: "gdrive",
      url: "https://drive.google.com/file/d/1Fy3D6_x0EXmm1vRsCmw0LW2Bw_2b4ezB/view?usp=sharing",
      embedUrl:
        "https://drive.google.com/file/d/1Fy3D6_x0EXmm1vRsCmw0LW2Bw_2b4ezB/preview",
    },
    images: [
      "/project/Dash_AQI_MQ135.webp",
      "/project/AQI_MQ135.webp",
      // "/projects/busstop/hardware.webp",
    ],
    highlights: [
      "Measures AQI/Smoke/Temp/Humidity + GPS location.",
      "Live dashboards (Blynk) with history & notifications.",
      "Location-based mapping across bus stops.",
    ],
    meta: {
      role: "Firmware Engineer",
      period: "2023",
    },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "MQ-135", category: "sensor" },
      { label: "MQ-2", category: "sensor" },
      { label: "DHT22", category: "sensor" },
      { label: "GPS NEO6", category: "sensor" },
      { label: "Blynk", category: "iot" },
      { label: "WiFi", category: "network" },
      { label: "Smart City", category: "iot" },
    ],
    sections: [
      {
        title: "Project Summary",
        paragraphs: [
          "ConnectX Air is an ESP32-based air quality monitor that aggregates MQ-135 (Air Quality), MQ-2 (Smoke), and DHT22 (Temperature & Humidity) sensor data with GPS NEO6 location. Telemetry is sent to Blynk Cloud for live web & mobile dashboards.",
        ],
      },
      {
        title: "My Role: Group Leader / Firmware & Electrical Engineer",
        paragraphs: [
          "Programmed the ESP32, integrated & calibrated sensors (MQ-2, MQ-135, DHT22, GPS NEO6), and implemented real-time uplink to Blynk Cloud.",
        ],
      },
      {
        title: "Key Features",
        subSections: [
          {
            title: "Multi-Parameter Monitoring",
            bullets: [
              "Measures AQI (air quality), smoke emissions, temperature, and humidity simultaneously.",
            ],
          },
          {
            title: "GPS Location Tracking",
            bullets: [
              "GPS NEO6 embeds device coordinates for location-aware pollution mapping.",
            ],
          },
          {
            title: "Real-time Dashboard & Notifications",
            bullets: [
              "Live monitoring via Blynk (mobile & web), historical charts, and alert notifications.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Data Flow",
            bullets: [
              "MQ-2, MQ-135, and DHT22 acquire environment data.",
              "ESP32 fuses sensor readings with GPS NEO6 location.",
              "Uplink to Blynk Cloud over the internet.",
              "Users access dashboards via Blynk (mobile/web).",
            ],
          },
          {
            title: "Use Case",
            bullets: [
              "Passengers/Public: shows real-time air quality at bus stops.",
              "Urban Planners/Agencies: location-based data to pinpoint hotspots for policy or green-zone planning.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "MCU: ESP-32 DEVKIT 1.",
              "Sensors: MQ-2 (Smoke), MQ-135 (Air Quality), DHT22 (Temp/Humidity), GPS NEO6 (Location).",
              "Indicators: Buzzer and RGB LED for local alerts.",
            ],
          },
          {
            title: "Platform & Interface",
            bullets: [
              "Built end-to-end on Blynk: cloud backend, mobile app, and web dashboard.",
            ],
          },
        ],
      },
      {
        title: "Project Impact & Future Improvements",
        subSections: [
          {
            title: "Expected Impact",
            bullets: [
              "Provide Critical Data: real-time air quality data per bus stop for intervention targeting.",
              "Increase Public Awareness: accessible info for passengers & communities.",
              "Foundation for Policy: evidence base for better urban air quality policies.",
            ],
          },
          {
            title: "Future Improvements",
            bullets: [
              "Feature Development: expand HW/SW features based on testing & feedback.",
              "Business Analysis: explore commercialization strategy & market fit.",
              "Commercial Testing: broader real-world validation in public spaces.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "cabbage-temp-control",
    title: "Automated Temperature Control for Cabbage Growth",
    subtitle: "REEC Lab Student Project Competition 2023",
    summary:
      "A prototype to maintain ideal temperature for cabbage growth using ESP32 + DHT22 with real-time monitoring and control via Blynk. Designed to counter climate-change effects on agriculture by automating cooling and enabling remote supervision.",
    cover: "/project/reeec_cov.webp", // taruh foto prototipe/instalasi sebagai visual utama
    images: ["/project/reec.webp", "/project/reec1.webp"],
    highlights: [
      "Real-time temp & humidity monitoring with DHT22.",
      "Automated cooling control based on threshold (e.g., >26 °C → Fan ON).",
      "Remote monitoring & Auto/Manual control through Blynk.",
    ],
    meta: {
      role: "Electronics & IoT System Designer",
      period: "2023",
    },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "DHT22", category: "sensor" },
      { label: "Soil Moisture", category: "sensor" },
      { label: "BH1750", category: "sensor" },
      { label: "MQ-135", category: "sensor" },
      { label: "Blynk", category: "iot" },
      { label: "Climate Control", category: "iot" },
      { label: "WiFi", category: "network" },
    ],
    sections: [
      {
        title: "Project Summary",
        paragraphs: [
          "In response to climate-change challenges in agriculture, this project designs a temperature-control prototype for cabbage growth. An ESP32 gathers sensor data in real time and, via Blynk, enables remote monitoring and control to maintain optimal growing conditions and improve yields.",
        ],
      },

      {
        title: "Key Features & System Capabilities",
        subSections: [
          {
            title: "Real-time Monitoring",
            bullets: [
              "Continuous temperature & humidity tracking using DHT22.",
            ],
          },
          {
            title: "Automated Temperature Control",
            bullets: [
              "Automatic fan/cooling control from sensor thresholds (e.g., Temperature > 26 °C → Fan ON).",
            ],
          },
          {
            title: "Remote Control via Blynk",
            bullets: [
              "User-friendly dashboard (mobile/desktop) with Auto & Manual modes for remote monitoring and actuation.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Logic Flow",
            bullets: [
              "START → Initialize I/O → Blynk Interface.",
              "Reads Temperature, Humidity, Soil Moisture, Light (BH1750), and Air Quality (MQ-135).",
              "Auto Mode activates Fan/Spray/Pump/Lamp when readings cross predefined thresholds.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "ESP32 as main controller for data acquisition and control logic.",
              "Primary sensor: DHT22 (temp/RH). Supporting sensors: Soil Moisture, BH1750 (lux), MQ-135 (air quality).",
            ],
          },
          {
            title: "Platform & Interface",
            bullets: [
              "Blynk Platform for real-time dashboards and remote control (mobile & desktop).",
              "Simple Auto/Manual switching and threshold configuration.",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes",
            bullets: [
              "Practical & affordable IoT solution for climate-driven agricultural challenges.",
              "Functional prototype: effectively monitors and regulates temperature.",
              "International recognition: Finalist at REEC Lab Student Project Competition, Chiang Mai University (2023).",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "auto-attendance-temp-scanner",
    title: "Automated Attendance & Temp Scanner",
    subtitle: "Web App • Automation • Health Tech",
    summary:
      "Built during the peak of COVID-19 to replace high-risk manual attendance at the UNINUS campus library. The system integrates a non-contact temperature sensor and E-KTM (RFID/NFC) attendance, sending data wirelessly to a local web server with auto Excel export.",
    cover: "/project/nonc_cover.webp", // taruh foto prototipe / dashboard sebagai hero
    images: [
      "/project/Non-Contac temperature.webp",
      // "/projects/attendance-temp/hardware-internal.webp",
      // "/projects/attendance-temp/web-dashboard.webp",
    ],
    highlights: [
      "MLX90614 infrared sensor for accurate, contactless body temperature.",
      "E-KTM (RFID/NFC, RC522) attendance—no handwriting, no contact.",
      "Local web dashboard (XAMPP) with live data & Excel export.",
      "ESP32 + FreeRTOS multitasking; Kalman Filter for smoother readings.",
    ],
    meta: {
      role: "Firmware & Web Developer",
      period: "2021",
    },
    stack: [
      { label: "ESP32", category: "microcontroller" },
      { label: "FreeRTOS", category: "firmware" },
      { label: "MLX90614", category: "sensor" },
      { label: "RC522 (RFID/NFC)", category: "sensor" },
      { label: "WiFi", category: "network" },
      { label: "PHP", category: "web" },
    ],
    sections: [
      {
        title: "Key Features",
        subSections: [
          {
            title: "Non-Contact Temperature Scanning",
            bullets: [
              "MLX90614 infrared sensor for automatic, accurate readings without physical contact.",
            ],
          },
          {
            title: "E-KTM Based Attendance",
            bullets: [
              "RC522 (RFID/NFC) reader identifies students/staff via E-KTM.",
            ],
          },
          {
            title: "Local Web Dashboard",
            bullets: [
              "Locally-hosted monitoring (XAMPP) to view real-time temperature & attendance.",
            ],
          },
          {
            title: "Automated Excel Export",
            bullets: [
              "PHP script exports MySQL records to Microsoft Excel for reporting.",
            ],
          },
        ],
      },
      {
        title: "Architecture & Technical Implementation",
        subSections: [
          {
            title: "Architecture & Data Flow",
            bullets: [
              "Input: MLX90614 reads temperature, RC522 scans E-KTM.",
              "Processing: ESP32 with FreeRTOS handles concurrent tasks; Kalman Filter smooths temperature data.",
              "Output: WiFi → local XAMPP server → MySQL; displayed on PHP dashboard & on-device LCD/OLED.",
            ],
          },
          {
            title: "Hardware",
            bullets: [
              "Microcontroller: ESP32.",
              "Sensors: MLX90614 (IR Temp), RC522 (RFID/NFC).",
              "User Interface: LCD/OLED for local status.",
            ],
          },
          {
            title: "Platform & Software",
            bullets: [
              "Local Server: XAMPP (Apache, MySQL, PHP, phpMyAdmin).",
              "Dashboard: Custom PHP + HTML/CSS/JS.",
              "Embedded OS: FreeRTOS on ESP32 for multitasking.",
            ],
          },
        ],
      },
      {
        title: "Project Impact",
        subSections: [
          {
            title: "Outcomes",
            bullets: [
              "Enhanced health & safety: eliminated contact-based attendance during the pandemic.",
              "Digitization & efficiency: automated records with easy Excel reporting.",
              "Early screening: integrated temperature checks as preventive measure.",
            ],
          },
        ],
      },
    ],
  },

  // ... data proyek lain persis seperti sebelumnya ...
];

/* =================== Helpers =================== */

/** map kategori -> style (sesuai sketsa: rounded pill + outline) */
const CATEGORY_STYLES: Record<StackCategory, string> = {
  microcontroller: "bg-emerald-500 text-black/85 outline-1 outline-black/20",
  sensor: "bg-lime-400 text-black/85 outline-1 outline-black/20",
  firmware: "bg-amber-400 text-black/85 outline-1 outline-black/20",
  protocol: "bg-fuchsia-500 text-white outline-1 outline-white/20",
  network: "bg-sky-500 text-white outline-1 outline-white/20",
  iot: "bg-pink-500 text-white outline-1 outline-white/20",
  software: "bg-cyan-400 text-black/85 outline-1 outline-black/20",
  web: "bg-indigo-500 text-white outline-1 outline-white/20",
  mobile: "bg-rose-500 text-white outline-1 outline-white/20",
  db: "bg-violet-500 text-white outline-1 outline-white/20",
  cloud: "bg-purple-500 text-white outline-1 outline-white/20",
  power: "bg-orange-500 text-black/85 outline-1 outline-black/20",
  other: "bg-slate-400 text-black/85 outline-1 outline-black/20",
};

/** auto-guess kategori dari label (kalau user tidak isi) */
function guessCategory(label: string): StackCategory {
  const L = label.toLowerCase();
  if (/(esp32|stm32|mcu|micro)/.test(L)) return "microcontroller";
  if (/(mlx|mq-|sensor|bh1750|pzem|rc522|gps|soil)/.test(L)) return "sensor";
  if (/(keil|platformio|stmcube|freertos|firmware)/.test(L)) return "firmware";
  if (/(mqtt|modbus|rtu|http|protocol)/.test(L)) return "protocol";
  if (/(wifi|lora|bluetooth|gateway|sim)/.test(L)) return "network";
  if (/(blynk|node-red|iot)/.test(L)) return "iot";
  if (/(php|python|langchain|coqui|whisper)/.test(L)) return "software";
  if (/(laravel|html|css|js|web|dashboard)/.test(L)) return "web";
  if (/(android|studio|mobile)/.test(L)) return "mobile";
  if (/(mysql|db|influx|postgres)/.test(L)) return "db";
  if (/(cloud)/.test(L)) return "cloud";
  if (/(pump|relay|power|pzem)/.test(L)) return "power";
  return "other";
}

/** normalisasi stack -> array objek dengan kategori & style final */
function normalizeStack(stack?: StackToken[]) {
  if (!stack?.length) return [];
  return stack.map((t) => {
    if (typeof t === "string") {
      const category = guessCategory(t);
      return { label: t, category, colorClass: undefined } as {
        label: string;
        category: StackCategory;
        colorClass?: string;
      };
    }
    return {
      label: t.label,
      category: t.category ?? guessCategory(t.label),
      colorClass: t.colorClass,
    };
  });
}

/* =================== Carousel =================== */

function useCarousel(length: number) {
  const [idx, setIdx] = useState(0);
  const clamp = useCallback(
    (i: number) => (length <= 0 ? 0 : (i + length) % length),
    [length]
  );
  const next = useCallback(() => setIdx((v) => clamp(v + 1)), [clamp]);
  const prev = useCallback(() => setIdx((v) => clamp(v - 1)), [clamp]);
  const go = useCallback((i: number) => setIdx(clamp(i)), [clamp]);
  return { idx, next, prev, go, setIdx };
}

/* =================== Small UI bits =================== */

const Divider = () => <div className='my-5 h-px w-full bg-white/10' />;

/** Badge ala sketsa: rounded-full, outline, subtle shadow */
function StackBadge({
  label,
  category,
  colorClass,
}: Readonly<{
  label: string;
  category: StackCategory;
  colorClass?: string;
}>) {
  const base =
    // lebih “kotak”, pad ketat, font kecil
    "inline-flex items-center rounded-md px-2.5 py-[5px] text-[11.5px] font-semibold " +
    "shadow-sm outline outline-1 transition active:translate-y-[0.5px]";
  const palette =
    colorClass ?? CATEGORY_STYLES[category] ?? CATEGORY_STYLES.other;
  return <span className={`${base} ${palette}`}>{label}</span>;
}

/* =================== Slider =================== */

function ImageSlider({
  images,
  activeIndex,
  setActiveIndex,
}: Readonly<{
  images: string[];
  activeIndex: number;
  setActiveIndex: (n: number) => void;
}>) {
  const constraintsRef = useRef<HTMLDivElement | null>(null);
  const [direction, setDirection] = useState(0);

  const variants = useMemo(
    () => ({
      enter: (dir: number) => ({
        x: dir > 0 ? 60 : -60,
        opacity: 0,
        scale: 0.98,
      }),
      center: { x: 0, opacity: 1, scale: 1 },
      exit: (dir: number) => ({
        x: dir < 0 ? 60 : -60,
        opacity: 0,
        scale: 0.98,
      }),
    }),
    []
  );

  const next = () => {
    setDirection(1);
    setActiveIndex(activeIndex + 1);
  };
  const prev = () => {
    setDirection(-1);
    setActiveIndex(activeIndex - 1);
  };

  return (
    <div className='relative'>
      <div
        ref={constraintsRef}
        className='relative w-full overflow-hidden rounded-xl bg-[#0b0d18] ring-1 ring-white/10 h-52 md:h-64'
      >
        <AnimatePresence initial={false} custom={direction} mode='popLayout'>
          <motion.div
            key={activeIndex}
            className='absolute inset-0'
            custom={direction}
            initial='enter'
            animate='center'
            exit='exit'
            variants={variants}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            drag='x'
            dragConstraints={constraintsRef}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) next();
              else if (info.offset.x > 80) prev();
            }}
          >
            {images.length ? (
              <Image
                src={images[(activeIndex + images.length) % images.length]}
                alt='project image'
                fill
                sizes='(max-width: 768px) 100vw, 640px'
                className='object-contain bg-black'
                priority
              />
            ) : (
              <div className='absolute inset-0 grid place-items-center text-slate-400'>
                No image
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* controls */}
        <button
          onClick={prev}
          aria-label='Previous image'
          className='absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 backdrop-blur ring-1 ring-white/20 hover:bg-black/70 active:scale-95 transition'
        >
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            className='stroke-white/90 fill-none'
          >
            <path
              d='M15 18l-6-6 6-6'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
        <button
          onClick={next}
          aria-label='Next image'
          className='absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 backdrop-blur ring-1 ring-white/20 hover:bg-black/70 active:scale-95 transition'
        >
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            className='stroke-white/90 fill-none'
          >
            <path
              d='M9 6l6 6-6 6'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
      </div>

      {/* thumbnails */}
      {images.length > 1 && (
        <div className='mt-3 flex flex-wrap items-center gap-2'>
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActiveIndex(i)}
              className={`relative h-10 w-16 overflow-hidden rounded-md ring-1 transition ${
                i === (activeIndex + images.length) % images.length
                  ? "ring-cyan-400"
                  : "ring-white/10 hover:ring-white/30"
              }`}
            >
              <Image
                src={src}
                alt=''
                fill
                className='object-cover'
                sizes='64px'
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* =================== Modal =================== */

function ProjectModal({
  project,
  onClose,
}: Readonly<{
  project: Project;
  onClose: () => void;
}>) {
  const imgs = project.images?.length
    ? project.images
    : project.cover
    ? [project.cover]
    : [];
  const { idx, next, prev, setIdx } = useCarousel(imgs.length);

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  // auto-play
  useEffect(() => {
    if (imgs.length <= 1) return;
    const id = setInterval(() => next(), 3500);
    return () => clearInterval(id);
  }, [imgs.length, next]);

  // lock background scroll
  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  // progress bar
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? el.scrollTop / max : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // normalized stack
  const normalized = normalizeStack(project.stack);

  // --- di atas return ProjectModal ---
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        className='fixed inset-0 z-50'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button
          type='button'
          aria-label='Close dialog'
          className='absolute inset-0 bg-black/70 backdrop-blur-sm'
          onClick={onClose}
        />
        <motion.dialog
          className='absolute left-1/2 top-1/2 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2'
          initial={{ y: 30, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            transition: { duration: 0.35, ease: EASE_OUT },
          }}
          exit={{ y: 30, opacity: 0 }}
          aria-modal='true'
          aria-label={`${project.title} details`}
          open
        >
          <div className='relative rounded-2xl bg-[#0f1226] ring-1 ring-white/10 overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.55)]'>
            {/* progress bar */}
            <div className='absolute left-0 top-0 h-1 w-full bg-white/5'>
              <div
                className='h-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-emerald-400 transition-[width]'
                style={{
                  width: `${Math.min(100, Math.max(0, progress * 100))}%`,
                }}
              />
            </div>

            {/* scrollable content */}
            <div ref={scrollRef} className='max-h-[78vh] overflow-y-auto'>
              <div className='p-5 md:p-6'>
                {/* image */}
                <ImageSlider
                  images={imgs}
                  activeIndex={idx}
                  setActiveIndex={setIdx}
                />

                {/* title & year accent */}
                <div className='mt-5'>
                  <h3 className='text-2xl md:text-3xl font-bold text-cyan-300'>
                    {project.title}
                  </h3>

                  {project.meta?.period && (
                    <span className='mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500/15 via-fuchsia-500/15 to-emerald-500/15 text-cyan-200 ring-1 ring-white/10 px-3 py-1 text-xs font-semibold'>
                      <span className='inline-block h-1.5 w-1.5 rounded-full bg-cyan-400' />
                      {project.meta.period}
                    </span>
                  )}

                  {project.subtitle && (
                    <p className='text-slate-300/90 mt-2'>{project.subtitle}</p>
                  )}
                </div>

                <Divider />

                {/* summary (auto-link URL di text) */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: EASE_OUT },
                  }}
                >
                  <AutoLinkText
                    text={project.summary}
                    className='text-slate-200/90 leading-relaxed'
                    stopPropagation
                  />
                </motion.div>

                {/* Video Demo */}
                {project.video?.embedUrl && (
                  <>
                    <Divider />
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between'>
                        <h5 className='text-[11px] uppercase tracking-wider text-slate-400'>
                          Video Demo
                        </h5>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setVideoOpen(true);
                          }}
                          className='text-xs rounded-md px-2.5 py-1 ring-1 ring-white/10 hover:ring-white/20 bg-white/5 hover:bg-white/10 transition'
                        >
                          Zoom
                        </button>
                      </div>

                      <div className='relative overflow-hidden rounded-lg ring-1 ring-white/10 bg-black'>
                        {/* 16:9 aspect */}
                        <div
                          className='relative w-full'
                          style={{ paddingTop: "56.25%" }}
                        >
                          <iframe
                            src={project.video.embedUrl}
                            allow='autoplay; fullscreen'
                            allowFullScreen
                            className='absolute inset-0 w-full h-full'
                            title={project.video.title || "Project Video"}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* role */}
                {project.meta?.role && (
                  <>
                    <Divider />
                    <div>
                      <div className='text-[11px] uppercase tracking-wider text-slate-400'>
                        Role
                      </div>
                      <div className='text-[14.5px] font-semibold text-slate-100/95'>
                        {project.meta.role}
                      </div>
                    </div>
                  </>
                )}

                {/* rich sections */}
                {project.sections?.length ? (
                  <>
                    <Divider />
                    <div className='space-y-6'>
                      {project.sections.map((sec, i) => (
                        <section key={i} className='space-y-3'>
                          <h4 className='text-lg font-bold text-cyan-200 tracking-wide'>
                            {sec.title}
                          </h4>

                          {sec.paragraphs?.map((p, pi) => (
                            <AutoLinkText
                              key={pi}
                              text={p}
                              className='text-slate-200/90 leading-relaxed block'
                              stopPropagation
                            />
                          ))}

                          {sec.bullets?.length ? (
                            <ul className='list-disc pl-5 space-y-1.5 text-slate-200/90'>
                              {sec.bullets.map((b, bi) => (
                                <li key={bi}>{b}</li>
                              ))}
                            </ul>
                          ) : null}

                          {sec.subSections?.map((sub, si) => (
                            <div key={si} className='mt-3 space-y-2'>
                              <h5 className='font-semibold text-slate-100'>
                                {sub.title}
                              </h5>
                              {sub.paragraphs?.map((pp, ppi) => (
                                <AutoLinkText
                                  key={ppi}
                                  text={pp}
                                  className='text-slate-200/90 leading-relaxed block'
                                  stopPropagation
                                />
                              ))}
                              {sub.bullets?.length ? (
                                <ul className='list-disc pl-5 space-y-1.5 text-slate-200/90'>
                                  {sub.bullets.map((bb, bbi) => (
                                    <li key={bbi}>{bb}</li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          ))}
                        </section>
                      ))}
                    </div>
                  </>
                ) : null}

                {/* Resources (GitHub / Website) */}
                {(project.repository || project.website) && (
                  <>
                    <Divider />
                    <div className='flex items-center gap-3 flex-wrap'>
                      <span className='text-[11px] uppercase tracking-wider text-slate-400'>
                        Resources :
                      </span>

                      {project.repository && (
                        <a
                          href={project.repository}
                          target='_blank'
                          rel='noopener noreferrer'
                          onClick={(e) => e.stopPropagation()}
                          className='inline-flex items-center gap-2 rounded-md px-3 py-1.5 ring-1 ring-white/10 hover:ring-white/20 bg-white/5 hover:bg-white/10 transition'
                          aria-label='Open GitHub repository'
                        >
                          {/* GitHub logo (SVG) */}
                          <svg
                            width='18'
                            height='18'
                            viewBox='0 0 24 24'
                            className='fill-white/90'
                          >
                            <path d='M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.86 2.83 1.32 3.52 1.01.11-.78.42-1.32.76-1.63-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z' />
                          </svg>
                          <span className='text-sm font-medium'>GitHub</span>
                        </a>
                      )}

                      {project.website && (
                        <a
                          href={project.website}
                          target='_blank'
                          rel='noopener noreferrer'
                          onClick={(e) => e.stopPropagation()}
                          className='inline-flex items-center gap-2 rounded-md px-3 py-1.5 ring-1 ring-white/10 hover:ring-white/20 bg-white/5 hover:bg-white/10 transition'
                        >
                          <span className='text-sm font-medium'>Website</span>
                          <span className='text-xs'>↗</span>
                        </a>
                      )}
                    </div>
                  </>
                )}

                {/* Tech Stack — inline label + compact badges */}
                {normalized.length ? (
                  <>
                    <Divider />
                    <div className='flex items-center gap-2 flex-wrap'>
                      <span className='text-[11px] uppercase tracking-wider text-slate-400 shrink-0'>
                        Tech Stack :
                      </span>

                      <div className='flex items-center gap-1.5 flex-wrap'>
                        {normalized.map((it) => (
                          <StackBadge
                            key={`${it.label}-${it.category}`}
                            label={it.label}
                            category={(it.category ?? "other") as StackCategory}
                            colorClass={it.colorClass}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
            </div>

            {/* footer */}
            <div className='flex items-center justify-end gap-3 border-t border-white/10 bg-[#0b0e1d] px-4 py-3'>
              <span className='text-xs text-slate-400 mr-auto'>
                Use the ← / → keys to switch images
              </span>
              <button
                onClick={onClose}
                className='rounded-md px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10'
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </motion.dialog>
        {/* Video Zoom Overlay */}
        <AnimatePresence>
          {videoOpen && (
            <motion.div
              className='fixed inset-0 z-[60]'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                className='absolute inset-0 bg-black/80 backdrop-blur-sm'
                onClick={() => setVideoOpen(false)}
              />
              <motion.div
                className='absolute left-1/2 top-1/2 w-[92vw] max-w-5xl -translate-x-1/2 -translate-y-1/2'
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.25, ease: EASE_OUT },
                }}
                exit={{ scale: 0.95, opacity: 0 }}
              >
                <div className='relative rounded-xl overflow-hidden ring-1 ring-white/10 bg-black'>
                  {/* 16:9 */}
                  <div
                    className='relative w-full'
                    style={{ paddingTop: "56.25%" }}
                  >
                    <iframe
                      src={project.video?.embedUrl || ""}
                      allow='autoplay; fullscreen'
                      allowFullScreen
                      className='absolute inset-0 w-full h-full'
                      title={
                        (project.video?.title || "Project Video") + " – Zoom"
                      }
                    />
                  </div>
                  <div className='flex items-center justify-end gap-3 border-t border-white/10 bg-[#0b0e1d] px-4 py-2'>
                    <button
                      onClick={() => setVideoOpen(false)}
                      className='rounded-md px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-white/10'
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

/* =================== Card (preview text only at bottom) =================== */

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: EASE_OUT },
      }}
      viewport={{ once: true, amount: 0.3 }}
      className='h-full'
    >
      <button
        onClick={onOpen}
        className='group rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/45 via-fuchsia-500/30 to-transparent w-full h-full text-left'
      >
        <div className='rounded-2xl bg-[#0f1226]/95 ring-1 ring-white/10 overflow-hidden flex flex-col h-full shadow-[0_10px_40px_rgba(0,0,0,0.35)] group-hover:shadow-[0_16px_60px_rgba(34,211,238,0.18)] transition'>
          {/* header image */}
          <div className='relative h-56 md:h-60 bg-[#0b0d18] overflow-hidden'>
            {!p.cover ? (
              <div className='w-full h-full flex items-center justify-center bg-gradient-to-r from-blue-500/25 to-fuchsia-500/25'>
                <span className='text-slate-200 font-medium'>{p.title}</span>
              </div>
            ) : (
              <div className='w-full h-full bg-gradient-to-br from-[#0f1226] to-[#0b0d18] relative overflow-hidden'>
                <div
                  className='absolute w-full h-full'
                  style={{
                    backgroundImage: `url(${p.cover})`,
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: p.bgPos ?? "50% 50%",
                    transform: `translate(-50%, -50%) scale(${p.scale ?? 2})`,
                    transformOrigin: "center",
                    top: p.bgTopPercent ? `${p.bgTopPercent}%` : "50%",
                    left: "50%",
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
            )}
            <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(150px_90px_at_85%_15%,rgba(56,189,248,0.12),transparent),radial-gradient(150px_90px_at_0%_100%,rgba(217,70,239,0.12),transparent)]' />
          </div>

          {/* body */}
          <div className='p-5 md:p-6 flex flex-col flex-grow'>
            <h3 className='text-[18px] md:text-[20px] font-semibold mb-1.5 text-cyan-300'>
              {p.title}
            </h3>

            {/* Summary with auto-linked URL inside text; stopPropagation to keep card click clean */}
            <AutoLinkText
              text={p.summary}
              className='text-slate-300 text-[13.5px] md:text-[14.5px] leading-relaxed line-clamp-4'
              stopPropagation
            />

            {/* single preview text */}
            <div className='mt-3 text-[12px] text-slate-400 inline-flex items-center gap-1 opacity-90 group-hover:opacity-100'>
              <span className='inline-block h-1.5 w-1.5 rounded-full bg-cyan-300' />
              Preview →
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

/* =================== MAIN SECTION =================== */

export default function FeaturedProjects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const current = useMemo(
    () => PROJECTS.find((p) => p.id === openId) || null,
    [openId]
  );

  return (
    <section
      id='projects'
      className='relative bg-gradient-to-b from-black to-[#34377C] min-h-screen flex items-center py-12'
    >
      {/* subtle decorations */}
      <div className='pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl' />
      <div className='pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-3xl' />

      <div className='mx-auto max-w-7xl px-4'>
        <header className='mb-12 text-center'>
          <h2 className='text-4xl md:text-5xl font-extrabold tracking-tight text-white'>
            Projects
          </h2>
          <p className='mt-3 text-cyan-200/85 text-base md:text-lg font-medium'>
            Click a card to open details.
          </p>
        </header>

        <div className='grid gap-8 md:gap-10 md:grid-cols-3 auto-rows-[1fr]'>
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={() => setOpenId(p.id)} />
          ))}
        </div>
      </div>

      {current && (
        <ProjectModal project={current} onClose={() => setOpenId(null)} />
      )}
    </section>
  );
}
