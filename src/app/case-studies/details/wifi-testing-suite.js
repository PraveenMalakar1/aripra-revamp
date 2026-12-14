// Wi-Fi Testing Suite: copy AW-CS-13 (Aripra-CS13-WiFiTestingSuite.docx, founders 2026-12-14, text as supplied).
// Client name withheld pending permission. Stats: the doc's bold part, the rest its label.
// Not published (from the doc): SME row, client quote placeholder. TODO: client quote; confirm client naming and
// sharing permission; optional line about the suite being the foundation for the client's later tools (only if
// Prakash confirms). OptiFi Agent is covered separately (intentionally excluded).
const wifiTestingSuite = {
  "slug": "wifi-testing-suite",
  "name": "Wi-Fi Testing Suite",
  "badge": "Client Story - Wi-Fi Testing Suite",
  "title": "From needing dedicated hardware to a full Wi-Fi testing suite on a Mac and an iPhone.",
  "subtitle": "One developer. Seven years. About 14 native apps that let network engineers scan, test and fix Wi-Fi without dedicated equipment.",
  "description": "One developer. Seven years. About 14 native apps that let network engineers scan, test and fix Wi-Fi without dedicated equipment.",
  "stats": [
    {
      "text": "About 14 apps",
      "label": "across five tool families"
    },
    {
      "text": "7 years",
      "label": "of continuous delivery, 2011 to 2018"
    },
    {
      "text": "Mac and iOS",
      "label": "built natively for each platform"
    },
    {
      "text": "1 developer",
      "label": "behind the whole suite"
    },
    {
      "text": "C and C++",
      "label": "networking code in the speed test tools"
    }
  ],
  "client": [
    "A US cybersecurity company building specialist tools for network engineers, IT teams and Wi-Fi installers."
  ],
  "problem": [
    "Network engineers needed professional tools to scan, survey, test and fix Wi-Fi networks from a Mac or an iPhone. The alternative was dedicated hardware: expensive, slow to set up, and not something you carry to every site."
  ],
  "builtIntro": "A suite of native Mac and iOS apps, built over seven years as one product family. Each platform got its own app. The tools:",
  "features": [
    {
      "title": "Network speed tester.",
      "body": [
        "Measures bandwidth between two devices. It works as a client, a server or both, from iPhone to iPhone, iPhone to Mac, or to any device running iPerf 3. Each release was built on a different version of the iPerf library. The networking core is written in C and C++ for accurate measurement."
      ]
    },
    {
      "title": "Wi-Fi network inspector.",
      "body": [
        "Shows the details of the network a device is on: access point maker, MAC address, network name, and the device’s own IP and MAC address. Results can be named, saved and emailed. When App Store rules tightened, later versions dropped signal strength, channel and security type, and the app stayed approved."
      ]
    },
    {
      "title": "Sensor recorder.",
      "body": [
        "Records every sensor on the device to a file and can send the data to a server. Its main job was as a remote GPS for the client’s desktop Wi-Fi analysis tool, which adds the location to its readings. That makes outdoor Wi-Fi surveys possible."
      ]
    },
    {
      "title": "Bluetooth beacon finder.",
      "body": [
        "Finds nearby beacons, shows how far away each one is and lists its IDs. It alerts you when a beacon is close and lets you calibrate your own."
      ]
    },
    {
      "title": "Network device scanner (Mac only).",
      "body": [
        "A fast scan that finds every device on the network, with its hostname, MAC address and, often, its type: phone, laptop or router. Each device can have its own icon, remembered across scans, and results export to CSV."
      ]
    }
  ],
  "outcome": [
    "An engineer could test speed, inspect a network, record a survey location and map every device on a network from a laptop or a phone, with no dedicated kit. The apps are no longer on the App Store."
  ],
  "facts": [
    [
      "Product",
      "Wi-Fi Testing Suite, about 14 apps"
    ],
    [
      "Client",
      "Withheld pending permission"
    ],
    [
      "Geography",
      "US"
    ],
    [
      "Platform",
      "macOS and iOS"
    ],
    [
      "Engagement",
      "2011 to 2018, 1 developer"
    ],
    [
      "Core stack",
      "Objective-C · C · C++ · macOS SDK · iOS SDK"
    ]
  ]
};

export default wifiTestingSuite;
