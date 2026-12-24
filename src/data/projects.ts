import nucleo from "../assets/nucleo.jpg";
import barometerFlow from "../assets/barometer-flow.png";
import pdb from "../assets/pdb.png";
import pdbSchematic from "../assets/pdb-schematic.png";
import airspeedFlow from "../assets/airspeed-flow.png";
import robot from "../assets/robot.jpg";
import doomspray from "../assets/doomspray.png";
import movietime from "../assets/movietime.png";

export type Project = {
  id: number;
  title: string;
  summary: string;
  details: string[];
  tags: string[];
  img?: string;
  imgFit?: "cover" | "contain";
  extraImg?: string;
  extraImgAlt?: string;
  link?: string;
  linkLabel?: string;
  inProgress?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 8,
    title: "ICP-20100 Barometer Driver",
    summary: "Non-blocking C++ driver that feeds pressure and temperature data to WARG's custom quadcopter flight controller.",
    details: [
      "Built a 3-stage DMA state machine that checks the sensor's FIFO, reads 6 bytes in one burst, and flags new samples without blocking the CPU.",
      "Runs with the attitude manager, a 1 kHz FreeRTOS task that polls the driver and sends readings to telemetry.",
      "Uses timeouts and read-back checks on register writes to catch sensor startup faults.",
    ],
    tags: ["C++", "STM32", "I2C", "DMA", "FreeRTOS"],
    img: nucleo,
    extraImg: barometerFlow,
    extraImgAlt: "Data flow from the FreeRTOS task through two DMA reads and back",
    link: "https://github.com/UWARG/efs-zeropilot-4.0/blob/main/stm32l552xx/boardfiles/drivers/barometer/icp_20100.cpp",
    linkLabel: "View the code",
    featured: true,
  },
  {
    id: 9,
    title: "6S Power Distribution Board",
    summary: "4-layer PCB that splits one drone battery input into six outputs.",
    details: [
      "Designed and routed the board in Altium, with one XT60 input and six XT30 outputs.",
      "Gave ground and battery voltage their own inner layers for a low-resistance current path.",
      "Added copper pours and via arrays to share current between layers.",
    ],
    tags: ["Altium", "4-layer PCB", "Power"],
    img: pdb,
    imgFit: "contain",
    extraImg: pdbSchematic,
    extraImgAlt: "Schematic with one XT60 input and six XT30 outputs",
    featured: true,
  },
  {
    id: 10,
    title: "CAN Airspeed Sensor Driver",
    summary: "C++ driver that turns DroneCAN pressure messages into airspeed for WARG's flight software.",
    details: [
      "Decodes raw air data messages from the CAN bus and converts differential pressure to airspeed.",
      "Averages startup samples to remove sensor offset, and rejects the calibration if the readings are too noisy.",
      "Shares readings safely between tasks with FreeRTOS critical sections, and reports a timeout if the sensor goes quiet.",
    ],
    tags: ["C++", "STM32", "CAN", "DroneCAN", "FreeRTOS"],
    img: airspeedFlow,
    imgFit: "contain",
    inProgress: true,
    featured: true,
  },
  {
    id: 11,
    title: "Laundry Detector",
    summary: "Bare-metal STM32 project that will use an accelerometer to tell when a laundry load is done.",
    details: [
      "Working now: startup code, linker script, Makefile, and GPIO code for an STM32F446RE Nucleo board, written without a HAL.",
      "Next: an ADXL345 accelerometer driver, then detecting when the machine stops.",
    ],
    tags: ["C", "STM32", "Bare metal"],
    link: "https://github.com/JasianE/laundry-detector",
    linkLabel: "View the code",
    inProgress: true,
    featured: true,
  },
  {
    id: 3,
    title: "WasteMan",
    summary: "Raspberry Pi camera and live dashboard for tracking food waste. 1st place at DeerHacks 2026!",
    details: ["Raspberry Pi camera with real time food monitoring, and a React dashboard with live analysis.", "Won 1st place at DeerHacks 2026."],
    tags: ["Raspberry Pi", "React", "Hackathon winner"],
    img: "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/389/023/datas/original.jpeg",
    link: "https://devpost.com/software/thewasteman",
    linkLabel: "View on Devpost",
  },
  {
    id: 1,
    title: "Engagemint",
    summary: "Raspberry Pi camera and dashboard that analyze student engagement. 1st place at the GDG 2026 Mac-a-thon!",
    details: ["An embedded Raspberry Pi camera and React dashboard that analyze student engagement in real time.", "Won 1st place at the GDG 2026 Mac-a-thon."],
    tags: ["Raspberry Pi", "React", "Hackathon winner"],
    img: "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/268/669/datas/gallery.jpg",
    link: "https://devpost.com/software/engagemint",
    linkLabel: "View on Devpost",
  },
  {
    id: 5,
    title: "UTRA Hacks Robot",
    summary: "Arduino robot that follows lines and avoids obstacles, built with a team in a weekend.",
    details: ["Built with a team at UTRA Hacks on an Arduino Uno.", "Uses line and color sensors to follow a path, an ultrasonic sensor to spot obstacles, and PWM motor control through an L298N driver."],
    tags: ["Arduino", "C++", "PWM"],
    img: robot,
  },
  {
    id: 6,
    title: "Doomspray",
    summary: "My first ever hardware hack: an Arduino build controlled by a Chrome extension.",
    details: ["Built with an Arduino and a custom 3D printed case, connected to a React Chrome extension with a Node.js and MongoDB backend.", "Coolest experience ever."],
    tags: ["Arduino", "Node.js", "3D printing"],
    img: doomspray,
    link: "https://dorahacks.io/buidl/26394",
    linkLabel: "View on DoraHacks",
  },
  {
    id: 4,
    title: "AroundU",
    summary: "Making campus connection even easier. Built fully with generative AI and spec driven development.",
    details: ["Built fully with generative AI using MCP and spec driven development, in TypeScript, React, and Tailwind."],
    tags: ["TypeScript", "React"],
    img: "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/004/437/737/datas/original.png",
    link: "https://devpost.com/software/campuspulse-mgyufq",
    linkLabel: "View on Devpost",
  },
  {
    id: 2,
    title: "MovieTime",
    summary: "Share movie recommendations with your friends! Built to learn .NET and TypeScript.",
    details: ["Built to learn .NET and TypeScript, and deployed with Azure services."],
    tags: [".NET", "TypeScript"],
    img: movietime,
    link: "https://movietime-livid.vercel.app/",
    linkLabel: "Open the app",
  },
];
