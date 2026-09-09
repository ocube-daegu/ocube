export const solutionQvision = {
  metadataTitle: "QVision · Vision AI for Traffic and Safety",
  metadataDescription:
    "QVision analyses existing CCTV live to detect traffic and hazards, connect events to control rooms, and mask personal data at the source.",
  hero: {
    eyebrow: "Vision AI Safety Platform",
    title: "QVision",
    description:
      "Existing CCTV analysed live —\ndetecting incidents and unsafe behaviour, masking personal data on the spot.",
    scroll: "SCROLL",
  },
  intro: {
    eyebrow: "Vision AI Safety Platform",
    title: "QVision",
    description:
      "Existing CCTV analysed live —\ndetecting incidents and unsafe behaviour, masking personal data on the spot.",
    imageAlt: "Robot and digital data illustration representing QVision video analysis",
  },
  overview: {
    eyebrow: "Overview",
    title: "Cameras you already have, working as traffic and safety sensors",
    description:
      "CCTV footage gives traffic counts by vehicle type, and potholes and incidents are detected live and passed to the control room.",
    items: [
      [
        "Recognising what is there",
        "Vehicles, pedestrians and two-wheelers told apart\nautomatically, and their movement followed",
      ],
      ["Traffic flow", "Counts by vehicle type, congestion and changes in speed,\nhour by hour"],
      [
        "Spotting danger",
        "Wrong-way driving, stopped vehicles, potholes and unsafe behaviour —\ncaught before they become accidents",
      ],
      [
        "Into the control room",
        "Events reach the control screen and the person on duty,\nand end up in statistics and reports",
      ],
    ],
  },
  features: {
    eyebrow: "Features",
    title: "Vehicles and road hazards,\nread live from the video",
    items: [
      {
        title: "Live traffic counting",
        description:
          "Vehicles are detected and classified from the footage,\ncounted by type and turned into statistics.",
        imageAlt: "Traffic analysis screen recognising vehicles and their paths at a junction",
        details: [
          ["Counting by type", "Passing vehicles sorted by type and counted automatically"],
          [
            "By direction at junctions",
            "Counts kept separately for each direction through the junction",
          ],
          ["Fixed or mobile", "Works for permanently installed and for mobile surveys"],
        ],
      },
      {
        title: "Live pothole detection",
        description:
          "Potholes are found live in the driving footage,\nand their location and details go to the control system.",
        imageAlt: "Driving footage detecting potholes and sending their position to a control map",
        details: [
          ["Whatever shape they take", "Trained on potholes of many shapes and sizes"],
          ["Detected and sent live", "Found while driving, and reported as it happens"],
          [
            "Control room integration",
            "A system to monitor and manage everything that has been found",
          ],
        ],
      },
    ],
  },
  tms: {
    eyebrow: "TMS · Traffic Measurement Solution",
    title: "Traffic counted by vehicle type,\nautomatically, as statistics",
    description: "Vision AI tells the vehicles apart and counts them by direction of travel.",
    metrics: [
      ["Training data", "Trained across many road environments\nto detect more reliably"],
      ["Vehicle classes", "Thirteen classes in all — the ministry's twelve, plus buses"],
      [
        "Direction tracking",
        "Counts tracked according to the direction taken through the junction",
      ],
    ],
    services: [
      ["Traffic survey system", "Fixed and mobile cameras counting by vehicle type"],
      ["Signal control", "The counts feed the traffic signal control system"],
      [
        "Parking management",
        "Bay occupancy and vehicles entering and leaving,\nidentified to support parking management",
      ],
    ],
  },
  incident: {
    eyebrow: "Incident Detection",
    title: "Hazards on camera, turned into\nevents for the control room",
    description:
      "AI incident detection classifies what it sees and alerts both the system and the person on duty.",
    tags: [
      "Wrong-way driving",
      "Stopped vehicle",
      "Congestion",
      "Pedestrian on the carriageway",
      "Fallen object",
      "Poor visibility or smoke",
      "Road surface damage (pothole)",
      "Volume and vehicle type",
    ],
    items: [
      [
        "Designed against false alarms",
        "Confidence score, consecutive frames\nand human review before it is confirmed",
      ],
      [
        "Night and bad weather",
        "Detection in low light, backlight and rain,\ncorrected with real operating data",
      ],
      [
        "Protecting personal image data",
        "Blurring, separated access rights and retention limits keep it within the rules",
      ],
    ],
  },
  fit: {
    eyebrow: "Ideal Use Cases",
    title: "It suits places like these",
    description: "For places that need more out of the cameras already on the poles.",
    items: [
      [
        "Control rooms where someone must keep watching",
        "Too many screens to follow live, so footage only gets checked after the event",
      ],
      [
        "Where traffic surveys are done by hand",
        "Roads and junctions where the people and the weeks it takes are the problem",
      ],
      [
        "Where road inspection depends on patrols",
        "Potholes and cracks that ought to be found before anyone reports them",
      ],
      [
        "Where image data protection matters",
        "The original footage never leaves, and\npersonal data is masked where it is filmed",
      ],
    ],
  },
  backToTop: "Back to top",
} as const;
