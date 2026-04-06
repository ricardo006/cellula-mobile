export type UserRole = 'church_admin' | 'leader' | 'leader_trainee' | 'member' | 'visitor';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    churchId: string;
    cellId?: string;
    avatar?: string;
    phone?: string;
    createdAt: string;
}

export interface Church {
    id: string;
    name: string;
    planId: string;
    planExpiresAt: string;
    maxCells: number;
    cells: string[]; // IDs das células
    subscriptionStatus: 'active' | 'trial' | 'expired' | 'cancelled';
}

export interface MeetingOrder {
    id: string;
    prayer: { leaderId: string; description?: string };
    worship: { leaderId: string; song?: string };
    iceBreaker: { leaderId: string; activity?: string };
    word: { leaderId: string; topic?: string; duration?: number };
    prayerForMeal: { leaderId: string };
    snack: { memberId: string; item?: string };
}

export interface CellMeeting {
    id: string;
    cellId: string;
    date: string;
    status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
    order: MeetingOrder;
    attendance: {
        memberId: string;
        present: boolean;
        arrivedAt?: string;
    }[];
    notes?: string;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    type: 'attendance_report' | 'member_request' | 'meeting_preparation' | 'follow_up';
    status: 'pending' | 'in_progress' | 'completed';
    priority: 'high' | 'medium' | 'low';
    dueDate: string;
    cellId?: string;
    assignedTo: string;
    metadata?: any;
}

export interface Invitation {
    id: string;
    code: string;
    cellId: string;
    invitedBy: string;
    expiresAt: string;
    used: boolean;
    usedBy?: string;
    usedAt?: string;
}

export const PLANS = {
    free: { id: 'free', name: 'Grátis', maxCells: 1, price: 0, features: ['1 célula', 'Até 20 membros', 'Suporte básico'] },
    essential: { id: 'essential', name: 'Essencial', maxCells: 5, price: 49.90, features: ['5 células', 'Até 100 membros', 'Relatórios básicos'] },
    pro: { id: 'pro', name: 'Pro', maxCells: 20, price: 129.90, features: ['20 células', 'Até 500 membros', 'Relatórios avançados', 'Suporte prioritário'] },
    unlimited: { id: 'unlimited', name: 'Ilimitado', maxCells: 999, price: 299.90, features: ['Células ilimitadas', 'Membros ilimitados', 'API', 'Gerente dedicado'] }
};