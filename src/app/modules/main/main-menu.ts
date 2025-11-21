export const MENU_ITEMS: any[] = [
  {
    title: 'People Counting Camera',
    icon: "bx:bx-cctv",
    link: "/people_counting_camera",
    children: [
      {
        title: 'Camera Areas Map',
        icon: "custom:map",
        link: "/people_counting_camera/camera-areas-map",
      }
    ]
  },
  {
    title: 'Smart Sensors',
    icon: "ic:baseline-sensors",
    link: "/smart_sensors/plot_one",
    children: [
      {
        title: 'Campus Heart',
        // icon: "twemoji:letter-w",
        icon: "emojione-monotone:letter-h",
        link: "/smart_sensors/plot_one",
      },
      {
        title: 'Campus Court',
        // icon: "twemoji:letter-e",
        icon: "emojione-monotone:letter-c",
        link: "/smart_sensors/plot_two",
      }
    ]
  },
  {
    title: 'Alarms',
    icon: "bx:bx-bell",
    link: "/alarms",
  },
  {
    title: 'Trends',
    icon: "iconoir:reports",
    link: "/trends",
  },
  {
    title: 'Reports',
    icon: "bx:bx-file",
    link: "/reports"
  },
  {
    title: 'Logs',
    icon: "custom:logs",
    link: "/logs",
  },
  {
    title: 'Configuration',
    icon: "ep:setting",
    link: "/configurations",
  },
  
  
];