// Custom Google maps - add new maps here
// Maps are listed on the /maps page under their group heading, in the order below
// Each map opens in a new tab; leave url as "" to show a 'coming soon' pill

export interface TripMap {
  title: string;
  url: string;
}

export interface MapGroup {
  heading: string;
  maps: TripMap[];
}

export const mapGroups: MapGroup[] = [
  {
    heading: "Pinned UK maps",
    maps: [
      {
        title: "London",
        url: "https://www.google.com/maps/d/edit?mid=1WW1xk-Wkepg_h1T7tqXrwiX5yTA3lQI&usp=sharing",
      },
      {
        title: "Manchester",
        url: "https://www.google.com/maps/d/edit?mid=1aPXyf8315CLIM7HSZtbcjXY7Vtc&usp=sharing",
      },
      {
        title: "York",
        url: "https://www.google.com/maps/d/edit?mid=1dLi2Rxvc0oJWNspqRXmNOUEO4PGcqwA&usp=sharing",
      },
    ],
  },
  {
    heading: "Colin in Australia",
    maps: [
      {
        title: "Singapore",
        url: "https://www.google.com/maps/d/edit?mid=1qL2PSXD2nF0nexLLw6HZj5qRzALr9j8&usp=sharing",
      },
      {
        title: "Sydney",
        url: "https://www.google.com/maps/d/viewer?mid=1PlwinaOc2o2fOTpsCDfpXywWQFcN8U0&ll=-33.87324530000001%2C151.20713289999998&z=17",
      },
      {
        title: "Brisbane",
        url: "https://www.google.com/maps/d/edit?mid=1N8NSu9ZQvsHZMcadwpUhSMW0FcYF7dM&ll=-27.46753985849375%2C153.019579&z=18",
      },
      {
        title: "Adelaide",
        url: "https://www.google.com/maps/d/edit?mid=1Y1sc7KGZ7wHL-FqDXY5iVVtM7FjXR_w&ll=-34.92355335239462%2C138.5969471&z=18",
      },
      {
        title: "Melbourne",
        url: "https://www.google.com/maps/d/edit?mid=1IlipCTpP6kaEivWUuZU4pZnD7asKYzw&ll=-37.81849596867947%2C144.9448887222996&z=15",
      },
      {
        title: "Tasmania",
        url: "https://www.google.com/maps/d/edit?mid=1bftxoNGKIZXUaPpWLZNvYmBuPlKk4pE&ll=54.97111101721511%2C-3.4359725000000108&z=6",
      },
    ],
  },
  {
    heading: "Southeast Asia Phase 1 (Jon)",
    maps: [
      {
        title: "Kuala Lumpur",
        url: "https://www.google.com/maps/d/edit?mid=1NRSq2mAoaq1jhtI4lGbVVEwuDpnYyPY&usp=sharing",
      },
      {
        title: "Phnom Penh",
        url: "https://www.google.com/maps/d/edit?mid=1Z-sqQguMlX4b26h3OX8okwjheHg207M&usp=sharing",
      },
      {
        title: "Chau Doc / Can Tho",
        url: "https://www.google.com/maps/d/edit?mid=1b5Sz8KnuXFavf9qn0iuFVtSMtyRmUgs&usp=sharing",
      },
      {
        title: "Ho Chi Minh",
        url: "https://www.google.com/maps/d/edit?mid=1Vk6fXlfCLtdBEFjyOmzsS8Q2_F1gwEc&usp=sharing",
      },
      {
        title: "Hoi An",
        url: "https://www.google.com/maps/d/edit?mid=15gAnWgwgPppfLZ6yVwYw7iIMT0KnG2M&usp=sharing",
      },
      {
        title: "Da Nang",
        url: "https://www.google.com/maps/d/edit?mid=1rrA6tBZxT4wPpPNAbF9bnTnHakZijrc&usp=sharing",
      },
      {
        title: "Hue",
        url: "https://www.google.com/maps/d/edit?mid=1S9T3Pt8i4Im590CMDqFASnIq62Mpuv4&usp=sharing",
      },
      {
        title: "Hanoi",
        url: "https://www.google.com/maps/d/edit?mid=184hLcIdpGccApxI3AShafMb51ri0JoI&usp=sharing",
      },
      {
        title: "Taipei",
        url: "https://www.google.com/maps/d/edit?mid=1Z--stv02vPSrbAVlBd7OrWxrr-LYFHw&usp=sharing",
      },
    ],
  },
  {
    heading: "Southeast Asia Phase 2",
    maps: [
      {
        title: "Manila",
        url: "https://www.google.com/maps/d/edit?mid=1E2ljzvT9iN24pAJOyE2mf0iBuiFxSZU&usp=sharing",
      },
      {
        title: "Cebu City",
        url: "https://www.google.com/maps/d/edit?mid=1CQ56Oc1vjxd3_zndeEhKjqt0560p9JE&usp=sharing",
      },
      {
        title: "Tokyo",
        url: "https://www.google.com/maps/d/edit?hl=en&mid=1XYNn1fROliNG1Cbq7SoCzTaL9qC4dV0&ll=35.66263057624851%2C139.6807598&z=12",
      },
      {
        title: "Okayama",
        url: "https://www.google.com/maps/d/edit?mid=1w9I7kPZLC5da2Teep0f2bfrtWn1k3a4&usp=sharing",
      },
      {
        title: "Fukuoka",
        url: "https://www.google.com/maps/d/edit?mid=1f0_xwSvhobx6F8AC3g85VAXZK4XmYPc&usp=sharing",
      },
      {
        title: "Kobe",
        url: "https://www.google.com/maps/d/edit?mid=1XCkSGG3WlUBtU2DIhBkkWGW1gYoKDuE&usp=sharing",
      },
      {
        title: "Osaka",
        url: "https://www.google.com/maps/d/edit?mid=1ciIYE3d1Kl0YHrPZ4tNR7ARPSio1C-U&usp=sharing",
      },
      {
        title: "Kanazawa",
        url: "https://www.google.com/maps/d/edit?mid=1CTt2TYTa6UbV6pfuDxR_IvrUepZ80Ec&usp=sharing",
      },
      {
        title: "Seoul",
        url: "https://www.google.com/maps/d/edit?hl=en&mid=1VjNbYkQcdU5625e1YEGq8tZx3a4YmXI&ll=37.57254183861811%2C126.98388408861763&z=15",
      },
    ],
  },
  {
    heading: "Southeast Asia Phase 3 (Neil)",
    maps: [
      {
        title: "Hong Kong",
        url: "https://www.google.com/maps/d/edit?mid=1tF3-D320BpO_M19nqevL4nL_BoFC9w4&usp=sharing",
      },
      {
        title: "Guilin",
        url: "",
      },
      {
        title: "Chengdu",
        url: "",
      },
      {
        title: "Xi'an",
        url: "",
      },
      {
        title: "Beijing",
        url: "",
      },
    ],
  },
  {
    heading: "Colin in Paris",
    maps: [
      {
        title: "Paris",
        url: "https://www.google.com/maps/d/edit?mid=1eIuv88qYB2z1o_XAkRgbBTaqDOJ_87w&usp=sharing",
      },
      {
        title: "Brussels",
        url: "https://www.google.com/maps/d/edit?mid=1H1p36hLWdsUy_Y9oBetD0nSeyug3VfI&ll=50.84868765034315%2C4.363131099999982&z=18",
      },
    ],
  },
];
