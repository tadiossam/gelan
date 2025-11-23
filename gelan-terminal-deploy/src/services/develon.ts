export interface TelematicsData {
    equipmentId: string;
    engineHours: number;
    fuelLevel: number;
    latitude: number;
    longitude: number;
    status: 'active' | 'idle' | 'off';
    lastUpdated: string;
}

// Mock data store
const MOCK_TELEMATICS: Record<string, TelematicsData> = {
    'DZ-0264': {
        equipmentId: 'DZ-0264',
        engineHours: 12450,
        fuelLevel: 78,
        latitude: 8.9806,
        longitude: 38.7578,
        status: 'active',
        lastUpdated: new Date().toISOString()
    },
    'EX-0102': {
        equipmentId: 'EX-0102',
        engineHours: 8900,
        fuelLevel: 45,
        latitude: 8.9820,
        longitude: 38.7590,
        status: 'idle',
        lastUpdated: new Date().toISOString()
    },
    'WL-0056': {
        equipmentId: 'WL-0056',
        engineHours: 5600,
        fuelLevel: 92,
        latitude: 8.9815,
        longitude: 38.7560,
        status: 'off',
        lastUpdated: new Date().toISOString()
    }
};

export const DevelonService = {
    // Simulate authentication
    connect: async (username: string, apiKey: string): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Accept any non-empty credentials for demo
                resolve(username.length > 0 && apiKey.length > 0);
            }, 1500);
        });
    },

    // Get telematics for a specific machine
    getTelematics: async (equipmentId: string): Promise<TelematicsData | null> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = MOCK_TELEMATICS[equipmentId];
                if (data) {
                    // Add some random variation to simulate live data
                    const variation = Math.random() > 0.5 ? 0.1 : -0.1;
                    resolve({
                        ...data,
                        fuelLevel: Math.max(0, Math.min(100, data.fuelLevel + variation)),
                        lastUpdated: new Date().toISOString()
                    });
                } else {
                    resolve(null);
                }
            }, 500);
        });
    },

    // Get all fleet data
    getFleetStatus: async (): Promise<TelematicsData[]> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(Object.values(MOCK_TELEMATICS));
            }, 800);
        });
    }
};
