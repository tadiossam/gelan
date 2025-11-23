export type WorkOrderStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';
export type WorkOrderPriority = 'low' | 'medium' | 'high' | 'critical';

export interface WorkOrderCost {
    id: string;
    description: string;
    amount: number;
    type: 'labor' | 'parts' | 'other';
}

export interface WorkOrder {
    id: string;
    equipmentId: string;
    title: string;
    description: string;
    status: WorkOrderStatus;
    priority: WorkOrderPriority;
    assignedTo?: string; // Technician Name
    createdAt: string;
    dueDate?: string;
    completedAt?: string;
    costs: WorkOrderCost[];
}

const MOCK_WORK_ORDERS: WorkOrder[] = [
    {
        id: 'WO-2025-001',
        equipmentId: 'DZ-0264',
        title: 'Routine Oil Change',
        description: 'Perform standard 500h oil change and filter replacement.',
        status: 'completed',
        priority: 'medium',
        assignedTo: 'Tadios',
        createdAt: '2025-11-10T08:00:00Z',
        completedAt: '2025-11-10T14:30:00Z',
        costs: [
            { id: 'c1', description: 'Engine Oil (20L)', amount: 150, type: 'parts' },
            { id: 'c2', description: 'Labor (2h)', amount: 80, type: 'labor' },
        ]
    },
    {
        id: 'WO-2025-002',
        equipmentId: 'EX-0102',
        title: 'Hydraulic Leak Repair',
        description: 'Investigate and repair leak near main boom cylinder.',
        status: 'in-progress',
        priority: 'high',
        assignedTo: 'Tadios',
        createdAt: '2025-11-20T09:15:00Z',
        dueDate: '2025-11-22T17:00:00Z',
        costs: [
            { id: 'c3', description: 'Seal Kit', amount: 45, type: 'parts' },
        ]
    },
    {
        id: 'WO-2025-003',
        equipmentId: 'WL-0056',
        title: 'Brake Inspection',
        description: 'Operator reported spongy brakes. Inspect lines and pads.',
        status: 'pending',
        priority: 'critical',
        createdAt: '2025-11-21T16:00:00Z',
        dueDate: '2025-11-22T12:00:00Z',
        costs: []
    }
];

export const WorkOrderService = {
    getAll: async (): Promise<WorkOrder[]> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve([...MOCK_WORK_ORDERS]), 500);
        });
    },

    getById: async (id: string): Promise<WorkOrder | undefined> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(MOCK_WORK_ORDERS.find(w => w.id === id)), 300);
        });
    },

    create: async (order: Omit<WorkOrder, 'id' | 'createdAt' | 'costs'>): Promise<WorkOrder> => {
        return new Promise((resolve) => {
            const newOrder: WorkOrder = {
                ...order,
                id: `WO-2025-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
                createdAt: new Date().toISOString(),
                costs: []
            };
            MOCK_WORK_ORDERS.unshift(newOrder);
            setTimeout(() => resolve(newOrder), 500);
        });
    },

    updateStatus: async (id: string, status: WorkOrderStatus): Promise<void> => {
        return new Promise((resolve) => {
            const order = MOCK_WORK_ORDERS.find(w => w.id === id);
            if (order) {
                order.status = status;
                if (status === 'completed') {
                    order.completedAt = new Date().toISOString();
                }
            }
            setTimeout(resolve, 300);
        });
    },

    addCost: async (id: string, cost: Omit<WorkOrderCost, 'id'>): Promise<void> => {
        return new Promise((resolve) => {
            const order = MOCK_WORK_ORDERS.find(w => w.id === id);
            if (order) {
                order.costs.push({
                    ...cost,
                    id: Math.random().toString(36).substr(2, 9)
                });
            }
            setTimeout(resolve, 300);
        });
    }
};
