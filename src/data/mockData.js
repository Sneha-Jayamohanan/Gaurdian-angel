export const SAFE_PLACES = [
    {
        id: 1,
        name: "Central Library",
        type: "Safe Haven",
        description: "24/7 Security, Well lit",
        coordinates: [-122.4194, 37.7749], // San Francisco example
        safetyScore: 10
    },
    {
        id: 2,
        name: "Downtown Police Station",
        type: "Police",
        description: "Always open",
        coordinates: [-122.4094, 37.7849],
        safetyScore: 10
    },
    {
        id: 3,
        name: "Late Night Cafe",
        type: "Business",
        description: "Open until 3AM, bright",
        coordinates: [-122.4294, 37.7649],
        safetyScore: 8
    }
];

export const CAUTION_ZONES = [
    {
        id: 101,
        name: "Dim Alley",
        type: "Caution",
        description: "Poor lighting reported",
        coordinates: [-122.4150, 37.7700],
        radius: 0.002
    }
];

export const SAFE_ROUTES = [
    {
        id: 'r1',
        name: 'Library Walk',
        color: '#00ff88', // Safety Green
        path: [
            [37.7749, -122.4194],
            [37.7755, -122.4180],
            [37.7760, -122.4160],
            [37.7770, -122.4150]
        ]
    },
    {
        id: 'r2',
        name: 'Main St Patrol',
        color: '#00d4ff', // Cyan
        path: [
            [37.7849, -122.4094],
            [37.7840, -122.4100],
            [37.7830, -122.4110],
            [37.7820, -122.4120]
        ]
    }
];
