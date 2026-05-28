var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama1",
      "name": "Panorama(1)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7762977536812858,
          "pitch": 0.13701330070868956,
          "rotation": 0,
          "target": "1-panorama2"
        },
        {
          "yaw": 2.0169169720264426,
          "pitch": 0.08812784885554592,
          "rotation": 0,
          "target": "3-panorama3-1"
        },
        {
          "yaw": -1.533939376947572,
          "pitch": 0.0980449159943948,
          "rotation": 0,
          "target": "2-panorama"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-panorama2",
      "name": "Panorama(2)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.0993426765660352,
          "pitch": 0.14568321976256193,
          "rotation": 0,
          "target": "0-panorama1"
        },
        {
          "yaw": -1.225844261649609,
          "pitch": 0.05905693786993638,
          "rotation": 0,
          "target": "2-panorama"
        },
        {
          "yaw": -2.871353063932368,
          "pitch": 0.14111001128120648,
          "rotation": 0,
          "target": "3-panorama3-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama",
      "name": "Panorama",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.528503168526278,
          "pitch": 0.053130594073980575,
          "rotation": 0,
          "target": "3-panorama3-1"
        },
        {
          "yaw": 0.9020493138342722,
          "pitch": 0.03664557426045256,
          "rotation": 0,
          "target": "1-panorama2"
        },
        {
          "yaw": 0.7709958417980562,
          "pitch": 0.07429693126778325,
          "rotation": 0,
          "target": "0-panorama1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-panorama3-1",
      "name": "Panorama(3) (1)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.705513537368283,
          "pitch": 0.04809438390369536,
          "rotation": 0,
          "target": "2-panorama"
        },
        {
          "yaw": -0.41397001136163425,
          "pitch": 0.06273026969259732,
          "rotation": 0,
          "target": "0-panorama1"
        },
        {
          "yaw": 0.20492905863084054,
          "pitch": 0.06501563525833376,
          "rotation": 0,
          "target": "1-panorama2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
